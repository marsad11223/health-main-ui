import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { DepartmentsForm } from '@/lib/constants/schema';
import { Plus } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { DepartmentModal } from './Add-department-dialog';
import { departments } from '../Columns';

type DepartmentState = {
    data: any[];
    isEdit: boolean;
    open: boolean;
    dialogData: DepartmentsForm;
};

const Department = ({
    form,
    errors,
    showAdd = true,
    data,
}: {
    form?: any;
    errors?: React.ReactNode;
    data?: DepartmentsForm[];
    showAdd?: boolean;
}) => {
    const [department, setDepartment] = useState<DepartmentState>({
        data: [],
        isEdit: false,
        open: false,
        dialogData: { departmentName: '', description: '' },
    });

    const AddDepartment = (data: any) => {
        let updatedData: any[] = [];
        setDepartment((prev) => {
            // Check if the department already exists based on ID

            const existingIndex = prev.data.findIndex(
                (dept) => dept.id === data.id,
            );

            if (existingIndex !== -1) {
                // Update existing department
                updatedData = [...prev.data];
                updatedData[existingIndex] = {
                    ...updatedData[existingIndex],
                    ...data,
                };

                return {
                    ...prev,
                    data: updatedData,
                    open: false,
                };
            } else {
                // Add new department with a unique ID
                const newDepartment = {
                    ...data,
                    id: Date.now(), // Generate new ID
                };
                updatedData = [...prev.data, newDepartment];

                return {
                    ...prev,
                    data: updatedData,
                    open: false,
                };
            }
        });

        if (!form) return;
        form.setValue('departments', updatedData);
    };

    useEffect(() => {
        if (data && data) {
            setDepartment((prev) => ({
                ...prev,
                data: data,
            }));
        }
    }, [data]);

    const departmentColumns = useMemo(
        () => [
            ...departments,
            {
                accessorKey: 'action',
                header() {
                    return <div className="text-right">Action</div>;
                },
                cell({ row }) {
                    return (
                        <div className="flex items-center justify-end">
                            <Button
                                size={'icon'}
                                variant={'ghost'}
                                className="text-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setDepartment((prev) => ({
                                        ...prev,
                                        open: true,
                                        isEdit: true,
                                        dialogData: row.original,
                                    }));
                                }}
                            >
                                Edit
                            </Button>
                        </div>
                    );
                },
            },
        ],
        [],
    );
    return (
        <div className="rounded-lg border bg-white p-3 shadow-sm">
            <div className="flex items-center justify-between">
                <h2 className="mb-1 text-base font-semibold">Add Department</h2>

                {showAdd && (
                    <Button
                        onClick={() =>
                            setDepartment((prev) => ({
                                ...prev,
                                isEdit: false,
                                dialogData: {
                                    departmentName: '',
                                    description: '',
                                },

                                open: true,
                            }))
                        }
                        size={'sm'}
                        type="button"
                    >
                        <Plus strokeWidth={2.5} />
                        <span>Add</span>
                    </Button>
                )}
            </div>

            <DataTable
                data={department.data ?? []}
                columns={departmentColumns || []}
                containerClassName="!rounded-xl border border-gray-200 p-0 my-3"
            />

            <>{errors}</>

            <DepartmentModal
                title={
                    !department?.isEdit ? 'Add Department' : 'Edit Department'
                }
                open={department?.open}
                onFormSubmit={AddDepartment}
                data={department?.dialogData || {}}
                onOpenChange={() =>
                    setDepartment((prev) => ({
                        ...prev,
                        open: false,
                        isEdit: false,
                    }))
                }
                isEdit={department?.isEdit}
                handleDelete={() =>
                    setDepartment((prev) => ({
                        ...prev, // TODO
                        open: false,
                        data: prev.data.filter(
                            (item) => item.id !== department.dialogData.id,
                        ),
                    }))
                }
            />
        </div>
    );
};

export default Department;
