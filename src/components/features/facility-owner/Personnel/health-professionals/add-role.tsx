import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { Plus } from 'lucide-react';
import React, { useEffect } from 'react';

import { useState } from 'react';
import { OwnerEmployeeAssetsSchema } from '@/lib/constants/schema';
import { UseFormReturn } from 'react-hook-form';
import AddRoleDialog from './add-role-dialog';

type FacilityData = {
    data: any[];
    isEdit: boolean;
    open: boolean;
    dialogData: any;
};

const AddRole = ({
    form,
    error,
    data,
    detailsForm = false,
}: {
    form?: UseFormReturn<OwnerEmployeeAssetsSchema>;
    error?: React.ReactNode;
    data?: any[];
    detailsForm?: boolean;
}) => {
    const [handleRoleData, setHandleRoleData] = useState<FacilityData>({
        data: [],
        isEdit: false,
        open: false,
        dialogData: {},
    });

    const handleEditData = (data: any) => {
        setHandleRoleData({
            ...handleRoleData,
            open: true,
            dialogData: data,
            isEdit: true,
        });
    };

    const handleSubmitRole = (data: any) => {
        let updatedData: any[] = [];
        setHandleRoleData((prev) => {
            // Check if the department already exists based on ID

            const existingIndex = prev?.data?.findIndex(
                (dept) => dept.id === data.id,
            );

            if (existingIndex !== -1) {
                // Update existing department
                updatedData = [...prev?.data];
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
                const newData = {
                    ...data,
                    id: Date.now(), // Generate new ID
                };
                updatedData = [...prev?.data, newData];

                return {
                    ...prev,
                    data: updatedData,
                    open: false,
                };
            }
        });

        if (form && !detailsForm) {
            form.setValue('roles', updatedData);
        }
    };

    const columns: ColumnDef<any>[] = [
        {
            accessorKey: 'role',
            header: 'Name of Role',
        },
        {
            accessorKey: 'action',
            header: 'Action',
            cell: ({ row }) => (
                <div
                    onClick={() => handleEditData(row.original)}
                    className="text-blue-500"
                >
                    Edit
                </div>
            ),
        },
    ];

    useEffect(() => {
        if (data && data.length > 0) {
            setHandleRoleData((prev) => ({
                ...prev,
                data: data,
            }));
        }
    }, [data]);

    return (
        <section className="space-y-2 rounded-lg border border-gray-200 bg-white p-5">
            <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold">Assign Role</h4>

                <Button
                    onClick={() =>
                        setHandleRoleData({
                            ...handleRoleData,
                            open: true,
                            isEdit: false,
                            dialogData: {},
                        })
                    }
                    size={'sm'}
                    type="button"
                >
                    <Plus strokeWidth={2.5} />
                    <span>Assign</span>
                </Button>
            </div>

            <DataTable
                border={false}
                containerClassName="!rounded-xl border border-gray-200 p-0 my-3"
                columns={columns || []}
                data={handleRoleData?.data || []}
                loading={false}
            />

            <div>{error}</div>

            <AddRoleDialog
                open={handleRoleData.open}
                setOpen={(value: boolean) =>
                    setHandleRoleData((prev: any) => ({
                        ...prev,
                        open: value,
                    }))
                }
                handleSubmit={handleSubmitRole}
                dialogData={handleRoleData.dialogData ?? {}}
                edit={handleRoleData.isEdit}
            />
        </section>
    );
};

export default AddRole;
