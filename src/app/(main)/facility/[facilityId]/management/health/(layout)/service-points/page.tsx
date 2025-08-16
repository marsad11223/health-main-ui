'use client';
import React, { useEffect, useState } from 'react';
import { FacilityServicePoints } from '@/types/types';
import { useSearchParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { DataTable } from '@/components/common/data-table';
import { ColumnDef } from '@tanstack/react-table';
import {
    useGetServicePointsDataQuery,
    useCreateServicePointsMutation,
    useUpdateServicePointsMutation,
    useDeleteServicePointMutation,
} from '@/store/api-slices/facility/health/service-points-api';
import { ServicePointsModal } from '@/components/features/dashboard/service-points-modal/service-points-modal';
import { toast } from 'sonner';

import ConfirmDiaLog from '@/components/common/confirm-dialog';

const FacilitiesHealthDepartmentManagement = () => {
    const PAGE_LIMIT = 5;
    const searchParams = useSearchParams();
    const page = searchParams.get('page');
    const search = searchParams.get('search');
    const [showAdd, setShowAdd] = useState(false);
    // Extract filters dynamically
    const filters: Record<string, string | string[]> = {};
    searchParams.forEach((value, key) => {
        if (key.startsWith('filter_')) {
            const filterKey = key.replace('filter_', ''); // Remove prefix
            filters[filterKey] = value.includes(',') ? value.split(',') : value; // Handle multiple values
        }
    });
    const [isDeleteServicesOpen, setIsDeleteServicesOpen] = useState(false);
    const [handleDialog, setHandleDialog] = useState({
        data: {
            id: '',
            servicePointName: '',
            department: '',
            numberofStations: 0,
            numberofShifts: 0,
            shifts: 'no',
        } as FacilityServicePoints | undefined,
        isEdit: false,
    });

    const { data, isLoading, isFetching } = useGetServicePointsDataQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: search ?? undefined,
    });
    const [createServicePointMutation] = useCreateServicePointsMutation();
    const [updateServicePointMutation] = useUpdateServicePointsMutation();
    const [deleteServicePointMutation] = useDeleteServicePointMutation();

    const onFormSubmit = async (data: any) => {
        try {
            const mutation = handleDialog.isEdit
                ? updateServicePointMutation
                : createServicePointMutation;
            const action = handleDialog.isEdit ? 'updated' : 'created';

            const res = await mutation(data).unwrap();

            if (res.success) {
                toast.success(
                    res.message ?? `Service Point ${action} successfully`,
                );
                setShowAdd(false);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleDeleteService = async (id: string) => {
        // Delete API
        setIsDeleteServicesOpen(false);
        const res = await deleteServicePointMutation({
            idNumber: id,
        }).unwrap();

        if (res.success) {
            toast.success(res.message ?? 'Service Point deleted successfully');
            setShowAdd(false);
        } else {
            toast.error(res.message ?? 'Failed to delete Service Point');
        }
    };

    const EditService = (data: FacilityServicePoints) => {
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
                data: undefined,
                isEdit: false,
            });
        }
    }, [showAdd]);

    // columns
    const serviceColumns: ColumnDef<FacilityServicePoints>[] = [
        {
            accessorKey: 'servicePointName',
            header: 'Service Point Name',
        },

        {
            accessorKey: 'department',
            header: 'Department',
        },
        {
            accessorKey: 'numberofStations',
            header: 'Number of stations',
        },
        {
            accessorKey: 'shifts',
            header: 'Shifts',
        },
        {
            accessorKey: 'numberofShifts',
            header: 'Number of Shifts',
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
                            onClick={() => EditService(row.original)}
                        >
                            Edit
                        </Button>
                    </div>
                );
            },
        },
    ];

    console.log(handleDialog, 'handleDialog');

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
                    columns={serviceColumns || []}
                    pagination={{
                        page: data.currentPage || 1,
                        pageSize: PAGE_LIMIT,
                        totalCount: data.totalItems || 1,
                    }}
                />
            )}

            {/*  */}
            <ServicePointsModal
                title={
                    !handleDialog.isEdit
                        ? 'Add Service Point'
                        : 'Edit Service Point'
                }
                open={showAdd}
                onFormSubmit={onFormSubmit}
                data={handleDialog.data || {}}
                onOpenChange={setShowAdd}
                isEdit={handleDialog.isEdit}
                handleDelete={() => setIsDeleteServicesOpen(true)}
            />

            {/* Delete Confirmation Dialog */}
            <ConfirmDiaLog
                title="Delete"
                description="Are you sure you want to delete this service point?"
                open={isDeleteServicesOpen}
                onOpenChange={setIsDeleteServicesOpen}
                confirmButtonProps={{
                    children: (
                        <>
                            <p>Delete</p>
                        </>
                    ),
                    onClick: () =>
                        handleDialog.data &&
                        handleDeleteService(handleDialog.data?.id),
                    variant: 'destructive',
                }}
            />
        </section>
    );
};

export default FacilitiesHealthDepartmentManagement;
