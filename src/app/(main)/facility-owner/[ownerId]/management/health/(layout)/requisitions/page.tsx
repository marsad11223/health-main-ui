'use client';

import React, { useEffect, useState } from 'react';
import { Requisition } from '@/types/types';
import { useRouter, useSearchParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { DataTable } from '@/components/common/data-table';
import { ColumnDef } from '@tanstack/react-table';
import { toast } from 'sonner';
import {
    useCreateRequisitionMutation,
    useGetRequistionDataQuery,
} from '@/store/api-slices/facility/health/requistions-api';
import { StatusBadge } from '@/components/common/status-badge';
import RequisitionsFormModal from '@/components/features/facility-owner/health/Requisitions/requisitions-form-modal';
import { ROUTES } from '@/lib/constants/routes';

const FacilityHealthRequistions = () => {
    const PAGE_LIMIT = 5;
    const router = useRouter();
    const searchParams = useSearchParams();
    const page = searchParams.get('page');
    const search = searchParams.get('search');
    const filters: Record<string, string | string[]> = {};
    searchParams.forEach((value, key) => {
        if (key.startsWith('filter_')) {
            const filterKey = key.replace('filter_', ''); // Remove prefix
            filters[filterKey] = value.includes(',') ? value.split(',') : value; // Handle multiple values
        }
    });
    const [showAdd, setShowAdd] = useState(false);

    const [handleDialog, setHandleDialog] = useState({
        data: {},
        isView: false,
    });

    const { data, isLoading, isFetching } = useGetRequistionDataQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: search ?? undefined,
    });

    const [createRequisition] = useCreateRequisitionMutation();

    const onFormSubmit = async (data: any) => {
        try {
            const mutation = createRequisition;
            const action = 'created';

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

    const handleViewdata = (requisitionNumber: string) => {
        router.push(
            `${ROUTES.facilityOwner.dashboard('1').management.health.requisitions}/${requisitionNumber}`,
        );
    };

    useEffect(() => {
        if (!showAdd) {
            setHandleDialog({
                data: {},
                isView: false,
            });
        }
    }, [showAdd]);

    const requisitionColumns: ColumnDef<Requisition>[] = [
        {
            accessorKey: 'facilityName',
            header: 'Facility Name',
        },
        {
            accessorKey: 'requisitionNumber',
            header: 'Requisition Number',
        },
        {
            accessorKey: 'itemName',
            header: 'Item Name',
        },
        {
            accessorKey: 'itemDescription',
            header: 'Item Description',
        },
        {
            accessorKey: 'itemQuantity',
            header: 'Item Quantity',
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell({ row }) {
                return <StatusBadge>{row.original.status}</StatusBadge>;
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
                            onClick={() =>
                                handleViewdata(
                                    row?.original?.requisitionNumber || '',
                                )
                            }
                        >
                            View
                        </Button>
                    </div>
                );
            },
        },
    ];

    console.log('data For req', data);

    return (
        <section>
            <h2 className="mb-3 font-bold capitalize text-black">
                All Requisitions
            </h2>
            <Loader visible={isLoading || isFetching} />
            {!isLoading &&
                !isFetching &&
                (!data || (data && data.data?.length === 0)) && (
                    <EmptyState
                        title="NO Departments"
                        description="Click on '+Add' to enter new Departments details"
                        icon={<File width={60} />}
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
                    data={data.data || []}
                    columns={requisitionColumns || []}
                    pagination={{
                        page: data.currentPage || 1,
                        pageSize: PAGE_LIMIT,
                        totalCount: data.totalItems || 1,
                    }}
                />
            )}

            <RequisitionsFormModal
                title="Add Requisition"
                open={showAdd}
                onOpenChange={setShowAdd}
                data={handleDialog?.data || {}}
                onFormSubmit={onFormSubmit}
            />
        </section>
    );
};

export default FacilityHealthRequistions;
