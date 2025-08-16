'use client';

import { useMemo, useState } from 'react';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { useGetPurchaseOrderQuery } from '@/store/api-slices/moh/programs/uhc/delivery-notes/delivery-notes-api';
import Loader from '@/components/ui/loader';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { PurchaseOrder } from '@/types/types';
import FilterTabs from '@/components/common/filter-tabs';
import { StatusBadge } from '@/components/common/status-badge';
import { PurchaseOrderDialog } from '@/components/features/requisition/purchase-order-dialog';
import PurchaseSuccessModal from '@/components/features/requisition/purchase-success-modal';
import { useSearchParams } from 'next/navigation';

const TABS = [
    { label: 'All Purchase Orders', value: 'all' },
    { label: 'Delivered', value: 'Delivered' },
    { label: 'To Receive and Bill', value: 'To Receive and Bill' },
    { label: 'To Bill', value: 'To Bill' },
    { label: 'Completed', value: 'Completed' },
];

export default function PurchaseOrdersPage() {
    const searchParams = useSearchParams();
    const search = searchParams.get('search');

    const [currentTab, setCurrentTab] = useState(TABS[0].value);
    const {
        data: purchaseOrderData,
        isLoading,
        isFetching,
    } = useGetPurchaseOrderQuery(
        {
            page: 1,
            limit: 10,
            search: search || undefined,
            status: currentTab === 'all' ? undefined : currentTab,
        },
        {
            skip: !currentTab,
        },
    );
    const [selectedPurchaseOrderId, setPurchaseOrderID] = useState<
        string | null
    >(null);
    const orders: any = purchaseOrderData?.data || {};
    const [openSuccessDialog, setOpenSuccessDialog] = useState(false);

    const columns: ColumnDef<PurchaseOrder>[] = useMemo(
        () => [
            { accessorKey: 'poId', header: 'PO ID' },
            { accessorKey: 'county', header: 'County' },
            { accessorKey: 'dateIssued', header: 'Date Issued' },
            { accessorKey: 'supplier', header: 'Supplier' },
            {
                accessorKey: 'status',
                header: 'Status',
                cell({ row }) {
                    let variant = '';
                    switch (row.original.status) {
                        case 'partiallyFulfilled':
                            variant = 'destructive';
                            break;
                        case 'submitted':
                            variant = 'success';
                            break;
                        default:
                            variant = 'disabled';
                            break;
                    }
                    return (
                        <StatusBadge variant={variant as any}>
                            {row.original.status.charAt(0).toUpperCase() +
                                row.original.status.slice(1)}
                        </StatusBadge>
                    );
                },
            },
            {
                id: 'action',
                header: 'Action',
                cell: ({ row }: any) => (
                    <Button
                        variant="default"
                        size="sm"
                        onClick={() => {
                            setPurchaseOrderID(row?.original?.poId);
                        }}
                    >
                        View
                    </Button>
                ),
            },
        ],
        [],
    );
    const onSubmit = (data: any) => {
        console.log('Form Data:', data);
        setPurchaseOrderID(null);
        setOpenSuccessDialog(true);
    };
    return (
        <section className="space-y-5">
            <FilterTabs
                tabs={TABS}
                activeTab={currentTab}
                onTabChange={setCurrentTab}
            />

            <Loader visible={isLoading || isFetching} />

            {!isLoading && !isFetching && !orders?.data.length && (
                <div className="flex flex-col items-center justify-center gap-4">
                    <EmptyState
                        title="No Purchase Order Found"
                        description="There are no Purchase Order available at the moment"
                        icon={<File className="size-40" />}
                    />
                </div>
            )}

            {orders?.data && orders?.data.length > 0 && (
                <DataTable
                    data={orders?.data}
                    columns={columns}
                    pagination={{
                        page: orders?.pagination?.currentPage || 1,
                        pageSize: orders?.pagination?.perPage,
                        totalCount: orders?.pagination?.totalCount || 0,
                    }}
                />
            )}
            <PurchaseOrderDialog
                id={selectedPurchaseOrderId}
                requisitionsList={null}
                open={selectedPurchaseOrderId !== null}
                onClose={() => setPurchaseOrderID(null)}
                onSubmit={onSubmit}
            />
            <PurchaseSuccessModal
                title="Purchase Order Acknowledged"
                description="This purchase order has been successfully acknowledged"
                open={openSuccessDialog}
                onClose={() => setOpenSuccessDialog(false)}
            />
        </section>
    );
}
