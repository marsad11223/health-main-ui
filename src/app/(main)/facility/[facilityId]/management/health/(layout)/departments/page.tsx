'use client';
import React, { useEffect, useState } from 'react';
import { FacilityDepartments } from '@/types/types';
import { useSearchParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { DataTable } from '@/components/common/data-table';
import { ColumnDef } from '@tanstack/react-table';
import {
    useCreateDepartmentsMutation,
    useDeleteDepartmentMutation,
    useGetDepartmentsDataQuery,
    useUpdateDepartmentsMutation,
} from '@/store/api-slices/facility/health/department-apis';
import { DepartmentModal } from '@/components/features/facility/health/departments/departments-modal';
import { toast } from 'sonner';

import ConfirmDiaLog from '@/components/common/confirm-dialog';

const FacilitiesHealthDepartmentManagement = () => {
    const PAGE_LIMIT = 5;
    const searchParams = useSearchParams();
    const page = searchParams.get('page');
    const search = searchParams.get('search');
    const filters: Record<string, string | string[]> = {};
    const [showAdd, setShowAdd] = useState(false);

    searchParams.forEach((value, key) => {
        if (key.startsWith('filter_')) {
            const filterKey = key.replace('filter_', ''); // Remove prefix
            filters[filterKey] = value.includes(',') ? value.split(',') : value; // Handle multiple values
        }
    });
    const [isDeleteDepartmentOpen, setIsDeleteDepartmentOpen] = useState(false);
    const [handleDialog, setHandleDialog] = useState({
        data: {
            id: '',
            departmentName: '',
            description: '',
            action: '',
        } as FacilityDepartments,
        isEdit: false,
    });

    const { data, isLoading, isFetching } = useGetDepartmentsDataQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: search ?? undefined,
    });

    const [createDepartmentMutation] = useCreateDepartmentsMutation();
    const [updateDepartmentMutation] = useUpdateDepartmentsMutation();
    const [deleteDepartmentMutation] = useDeleteDepartmentMutation();

    const onFormSubmit = async (data: any) => {
        try {
            const mutation = handleDialog.isEdit
                ? updateDepartmentMutation
                : createDepartmentMutation;
            const action = handleDialog.isEdit ? 'updated' : 'created';

            const res = await mutation(data).unwrap();

            if (res.success) {
                toast.success(
                    res.message ?? `Department ${action} successfully`,
                );
                setShowAdd(false);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleDeleteDepartment = async (id: string) => {
        // Delete API
        setIsDeleteDepartmentOpen(false);
        const res = await deleteDepartmentMutation({
            idNumber: id,
        }).unwrap();

        if (res.success) {
            toast.success(res.message ?? 'Department deleted successfully');
            setShowAdd(false);
        } else {
            toast.error(res.message ?? 'Failed to delete Department');
        }
    };

    const EditDepartment = (data: FacilityDepartments) => {
        setHandleDialog({
            ...handleDialog,
            data,
            isEdit: true,
        });
        setShowAdd(true);
    };

    useEffect(() => {
        if (!showAdd) {
            setHandleDialog({
                data: {
                    id: '',
                    departmentName: '',
                    description: '',
                    action: '',
                },
                isEdit: false,
            });
        }
    }, [showAdd]);

    // columns
    const departmentColumns: ColumnDef<FacilityDepartments>[] = [
        {
            accessorKey: 'departmentName',
            header: 'Department Name',
        },

        {
            accessorKey: 'description',
            header: 'Description',
            filterFn: (row, id, value) => {
                return value.includes(row.getValue(id));
            },
        },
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
                            onClick={() => EditDepartment(row.original)}
                        >
                            Edit
                        </Button>
                    </div>
                );
            },
        },
    ];

    return (
        <section>
            <Loader visible={isLoading || isFetching} />
            {!isLoading &&
                !isFetching &&
                (!data || (data && data.data?.length === 0)) && (
                    <EmptyState
                        title="NO Departments"
                        description="Click on '+Add' to enter new Departments details"
                        icon={<File className="size-40" />}
                        button={
                            <Button
                                onClick={() => {
                                    setShowAdd(true);
                                }}
                            >
                                <Plus strokeWidth={2.5} />
                                <span>Add</span>
                            </Button>
                        }
                    />
                )}

            {data && data.success && data.data!.length > 0 && (
                <DataTable
                    data={data.data ?? []}
                    columns={departmentColumns || []}
                    pagination={{
                        page: data.currentPage || 1,
                        pageSize: PAGE_LIMIT,
                        totalCount: data.totalItems || 1,
                    }}
                />
            )}

            {/*  */}
            <DepartmentModal
                title={
                    !handleDialog.isEdit ? 'Add Department' : 'Edit Department'
                }
                open={showAdd}
                onFormSubmit={onFormSubmit}
                data={handleDialog.data || {}}
                onOpenChange={setShowAdd}
                isEdit={handleDialog.isEdit}
                handleDelete={() => setIsDeleteDepartmentOpen(true)}
            />

            {/* Delete Confirmation Dialog */}
            <ConfirmDiaLog
                title="Delete"
                description="Are you sure you want to delete this Department?"
                open={isDeleteDepartmentOpen}
                onOpenChange={setIsDeleteDepartmentOpen}
                confirmButtonProps={{
                    children: (
                        <>
                            <p>Delete</p>
                        </>
                    ),
                    onClick: () => handleDeleteDepartment(handleDialog.data.id),
                    variant: 'destructive',
                }}
            />
        </section>
    );
};

export default FacilitiesHealthDepartmentManagement;
