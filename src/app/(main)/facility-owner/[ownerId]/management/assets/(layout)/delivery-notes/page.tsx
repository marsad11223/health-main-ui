'use client';

import { useMemo, useState } from 'react';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { useGetDeliveryNotesQuery } from '@/store/api-slices/facility-owner/assets/delivery-notes/delivery-notes-api';
import Loader from '@/components/ui/loader';
import { EmptyState } from '@/components/common/empty-state';
import Image from 'next/image';
import { DeliveryNoteDialog } from '@/components/features/delivery-notes/delivery-note-dialog';
import { DeliveryNote } from '@/types/types';
import FilterTabs from '@/components/common/filter-tabs';
import { StatusBadge } from '@/components/common/status-badge';

import ActiveFilters from '@/components/common/Active-filters';

export default function DeliveryNotesPage() {
    const [selectedNote, setSelectedNote] = useState<DeliveryNote | null>(null);
    const {
        data: deliveryNotesData,
        isLoading,
        isFetching,
    } = useGetDeliveryNotesQuery({
        page: 1,
        limit: 10,
    });
    const TABS = [
        { label: 'All Delivery Notes', value: 'all' },
        { label: 'Dispatched', value: 'dispatched' },
        { label: 'Delivered', value: 'delivered' },
    ];

    const [currentTab, setCurrentTab] = useState(TABS[0].value);

    const handleViewDetails = (note: DeliveryNote) => {
        setSelectedNote(note);
    };

    const handleCloseModal = () => {
        setSelectedNote(null);
    };

    const columns: ColumnDef<DeliveryNote>[] = useMemo(
        () => [
            { accessorKey: 'id', header: 'Note ID' },
            { accessorKey: 'dateOfDispatch', header: 'Date of Dispatch' },
            { accessorKey: 'county', header: 'County' },
            { accessorKey: 'totalItems', header: 'Total Items' },
            {
                accessorKey: 'status',
                header: 'Status',
                cell({ row }) {
                    let variant = '';
                    switch (row.original.status) {
                        case 'Dispatched by County':
                            variant = 'primary';
                            break;
                        case 'Received by County':
                            variant = 'warning';
                            break;
                        case 'Dispatched by Vendor':
                            variant = 'destructive';
                            break;
                        case 'Received by Facility':
                            variant = 'success';
                            break;
                        default:
                            variant = 'disabled';
                            break;
                    }
                    return (
                        <StatusBadge variant={variant as any}>
                            {row.original.status}
                        </StatusBadge>
                    );
                },
            },
            {
                id: 'action',
                header: 'Action',
                cell: ({ row }) => (
                    <Button
                        variant="default"
                        size="sm"
                        onClick={() => handleViewDetails(row.original)}
                    >
                        View
                    </Button>
                ),
            },
        ],
        [],
    );

    return (
        <section className="space-y-2">
            <Loader visible={isLoading || isFetching} />
            <h2 className="font-bold capitalize text-black">
                Delivery Notes Overview
            </h2>
            <FilterTabs
                tabs={TABS}
                activeTab={currentTab}
                onTabChange={setCurrentTab}
            />

            <ActiveFilters />

            {!isLoading && !isFetching && !deliveryNotesData?.data?.length && (
                <div className="flex flex-col items-center justify-center gap-4">
                    <EmptyState
                        title="No Delivery Notes Found"
                        description="There are no delivery notes available at the moment"
                        icon={
                            <Image
                                src="/assets/svgs/file.svg"
                                alt="File icon"
                                width={160}
                                height={160}
                                className="size-40"
                            />
                        }
                    />
                </div>
            )}

            {deliveryNotesData?.data && deliveryNotesData.data.length > 0 && (
                <DataTable
                    data={deliveryNotesData.data}
                    columns={columns}
                    pagination={{
                        page: deliveryNotesData.currentPage || 1,
                        pageSize: 10,
                        totalCount: deliveryNotesData.totalItems || 0,
                    }}
                />
            )}

            {selectedNote && (
                <DeliveryNoteDialog
                    selectedNote={selectedNote}
                    onClose={handleCloseModal}
                />
            )}
        </section>
    );
}
