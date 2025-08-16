'use client';

import { useMemo, useState, useEffect } from 'react';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { useGetDeliveryNotesQuery } from '@/store/api-slices/moh/programs/uhc/delivery-notes/delivery-notes-api';
import Loader from '@/components/ui/loader';
import { EmptyState } from '@/components/common/empty-state';
import Image from 'next/image';
import { DeliveryNoteDialog } from '@/components/features/delivery-notes/delivery-notes-details-dialog';
import { DeliveryNote } from '@/types/types';
import FilterTabs from '@/components/common/filter-tabs';
import { StatusBadge } from '@/components/common/status-badge';
import { eventBus } from '@/app/utils/event-bus';
import { useDispatch } from 'react-redux';
import {
    clearActiveFilters,
    setActiveFilterKey,
} from '@/store/api-slices/filters-slice';
import { useSearchParams } from 'next/navigation';

const TABS = [
    { label: 'All Delivery Notes', value: 'all' },
    { label: 'Dispatched', value: 'dispatched' },
    { label: 'Delivered', value: 'delivered' },
    { label: 'Draft', value: 'draft' },
];

export default function DeliveryNotesPage() {
    const searchParams = useSearchParams();
    const search = searchParams.get('search');

    const [selectedNote, setSelectedNote] = useState<DeliveryNote | null>(null);
    const [currentTab, setCurrentTab] = useState(TABS[0].value);
    const dispatch = useDispatch();
    const {
        data: deliveryNotesData,
        isLoading,
        isFetching,
    } = useGetDeliveryNotesQuery({
        page: 1,
        limit: 10,
        filter: currentTab === 'all' ? undefined : currentTab,
        search: search || '',
    });

    // EventBus listener to open Delivery Note details dialog
    useEffect(() => {
        const handleViewDetails = (note: any) => {
            setSelectedNote(note as DeliveryNote);
        };

        eventBus.listen('viewDeliveryNote', handleViewDetails);

        return () => {
            eventBus.remove('viewDeliveryNote', handleViewDetails);
        };
    }, []);

    const handleCloseModal = () => {
        setSelectedNote(null);
    };

    useEffect(() => {
        dispatch(setActiveFilterKey('delivery-notes_moh'));

        return () => {
            dispatch(clearActiveFilters()); // dispatch reset on unmount
        };
    }, [dispatch]);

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
                        case 'dispatched':
                            variant = 'destructive';
                            break;
                        case 'delivered':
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
                cell: ({ row }) => (
                    <Button
                        variant="default"
                        size="sm"
                        onClick={() =>
                            eventBus.dispatch('viewDeliveryNote', row.original)
                        }
                    >
                        View
                    </Button>
                ),
            },
        ],
        [],
    );

    return (
        <section className="space-y-5">
            <FilterTabs
                tabs={TABS}
                activeTab={currentTab}
                onTabChange={setCurrentTab}
            />

            <Loader visible={isLoading || isFetching} />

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
                    isCreate={false} // Update mode
                />
            )}
        </section>
    );
}
