'use client';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { DeliveryNoteAddDialog } from '@/components/features/delivery-notes/delivery-note-add-dialog';
import { useSearchParams } from 'next/navigation';
import {
    clearActiveFilters,
    setActiveFilterKey,
} from '@/store/api-slices/filters-slice';
import { useDispatch } from 'react-redux';

import { PurchaseOrderDialog } from '@/components/features/requisition/purchase-order-dialog';
import OrderSubmissionModal from '@/components/features/requisition/order-submission-dialog';
import PurchaseSuccessModal from '@/components/features/requisition/purchase-success-modal';
import { ActionDropdown } from '@/components/common/action-dropdown';
import { toast } from 'sonner';
import RequisitionsModal from '@/components/features/requisition/requisitions-modal';
import { getFiltersFromSearchParams } from '@/lib/utils';
import Breadcrumb from '@/components/common/bread-crumbs';
import { useGetRequisitionsQuery } from '@/store/api-slices/facility/requisitions/api';
import Loader from '@/components/ui/loader';
import { useGenratePurchaseOrderMutation } from '@/store/api-slices/moh/programs/uhc/delivery-notes/delivery-notes-api';
import { SubCountyRequisitionTable } from '@/components/features/requisition/subcounty-requisitions-table';

export default function Page() {
    const dispatch = useDispatch();
    const [addDialogOpen, setAddDialogOpen] = useState(false);
    const [openOrderDialog, setOpenOrderDialog] = useState(false);
    const [openSubmissionDialog, setOpenSubmissionDialog] = useState(false);
    const [openSuccessDialog, setOpenSuccessDialog] = useState(false);

    const searchParams = useSearchParams();
    const [bulkActionsModalOpen, setBulkActionsModalOpen] = useState<{
        open: boolean;
        actionType: 'approve' | 'decline' | null;
    }>({
        open: false,
        actionType: null,
    });

    const { data: requisitionsData, isLoading } = useGetRequisitionsQuery({
        workflow_state: searchParams.get('filter_workflow_state') || undefined,
        from_date: searchParams.get('filter_dateRange_from') || undefined,
        to_date: searchParams.get('filter_dateRange_to') || undefined,
        search: searchParams.get('search') || undefined,
    });
    const [genratePurchaseOrder, { isLoading: isPurchaseOrderLoading }] =
        useGenratePurchaseOrderMutation();
    const filters = getFiltersFromSearchParams(searchParams);

    const handleAction = (actionType: string) => {
        console.log(`Performing action: ${actionType}`);
        // Here you would typically dispatch an action or call an API to perform the action
        // For now, we just close the modal
        if (actionType === 'approve') {
            toast.success('Requisitions approved successfully!');
        } else if (actionType === 'decline') {
            toast.error('Requisitions declined successfully!');
        }

        setBulkActionsModalOpen((prev) => ({
            ...prev,
            open: false,
            actionType: null,
        }));
    };

    useEffect(() => {
        dispatch(setActiveFilterKey('requisitions_sub_county_moh'));

        return () => {
            dispatch(clearActiveFilters()); // dispatch reset on unmount
        };
    }, [dispatch]);

    const reqIdsList = requisitionsData?.data?.data?.map((e: any) => e.name);

    const onSubmit = async (data: any) => {
        const orderPayload = {
            request_id: reqIdsList,
            date: data.Date,
            required_by: data['Required By'],
            vendor: data?.Vandor,
        };

        try {
            const response = await genratePurchaseOrder({
                ...orderPayload,
            }).unwrap();
            // @ts-expect-error: Ignoring potential type error for response.message.success
            if (response?.message.success) {
                // @ts-expect-error: Ignoring potential type error for response.message.message
                toast.success(response?.message?.message);
                setOpenSubmissionDialog(true);
            }
        } catch (error: any) {
            const errorMessage =
                error?.data?.error ||
                error?.data?.details ||
                'Failed to generate purchase order.';
            toast.error(errorMessage);
        }
    };
    return (
        <div>
            <div className="mb-4 rounded-lg bg-white p-4 shadow-sm">
                <Breadcrumb
                    items={[
                        {
                            label: 'Programs',
                            // href: '/moh/1/programs/uhc/devices',
                        },
                        {
                            label: 'Requisitions',
                            // href: 'requisitions',
                        },
                        {
                            label:
                                searchParams.get('county') || 'Not Available',
                        }, // no href, current page
                        { label: 'Kibwezi East' },
                    ]}
                />

                <div className="mt-4 space-y-2">
                    <h2 className="text-2xl font-bold text-gray-900">
                        Kibwezi East
                    </h2>
                    <p className="space-y-2 text-sm text-gray-600">
                        This is a view of the County, providing a brief summary
                        of its sub-counties and key statistics.
                    </p>
                </div>
            </div>
            <div className="rounded-2xl bg-white px-12 py-9">
                <div className="mb-5 flex items-start justify-between">
                    <div className="space-y-3 rounded-md border border-blue-500 bg-blue-100 px-3 py-2 text-primary">
                        <h5 className="font-semibold">
                            Sub County Aggregation
                        </h5>
                        <p className="text-sm font-medium">
                            Requested Facilities: 12
                        </p>
                        <p className="text-sm font-medium">
                            Total Requisitions: 12
                        </p>

                        <h5 className="font-semibold">Items Summary:</h5>
                        <p className="text-sm font-medium">Neon Tab 11: 10</p>
                        <p className="text-sm font-medium">
                            Desktop PC 13th Gen: 5
                        </p>
                    </div>
                    <div className="flex items-center justify-end space-x-2">
                        <ActionDropdown
                            onApprove={() =>
                                setBulkActionsModalOpen((prev) => ({
                                    ...prev,
                                    open: true,
                                    actionType: 'approve',
                                }))
                            }
                            onDecline={() =>
                                setBulkActionsModalOpen((prev) => ({
                                    ...prev,
                                    open: true,
                                    actionType: 'decline',
                                }))
                            }
                            disabled={filters.workflow_state !== 'DHA Approval'}
                        />
                        <Button
                            variant={'outline'}
                            disabled={
                                filters.workflow_state !== 'Approved By DHA'
                            }
                        >
                            Export Distribution Summary {filters.workflow_state}
                        </Button>
                        <Button
                            disabled={
                                filters.workflow_state !== 'Approved By DHA'
                            }
                            onClick={() => setOpenOrderDialog(true)}
                        >
                            Generate Purchase Order
                        </Button>
                    </div>
                </div>
                <Loader visible={isLoading} />
                <SubCountyRequisitionTable
                    data={requisitionsData?.data.data || []}
                />

                {addDialogOpen && (
                    <DeliveryNoteAddDialog
                        open={addDialogOpen}
                        onOpenChange={setAddDialogOpen}
                        purchaseOrder={requisitionsData?.data.data || []}
                    />
                )}

                <PurchaseOrderDialog
                    open={openOrderDialog}
                    requisitionsList={requisitionsData?.data.data || []}
                    onClose={() => setOpenOrderDialog(false)}
                    onSubmit={onSubmit}
                    idLoading={isPurchaseOrderLoading}
                />
                <OrderSubmissionModal
                    open={openSubmissionDialog}
                    onSubmission={() => {
                        setOpenSubmissionDialog(false);
                        setOpenOrderDialog(false);
                        setOpenSuccessDialog(true);
                    }}
                    onClose={() => {
                        setOpenSubmissionDialog(false);
                    }}
                />
                <PurchaseSuccessModal
                    open={openSuccessDialog}
                    onClose={() => setOpenSuccessDialog(false)}
                />

                <RequisitionsModal
                    data={{
                        countyName: 'Makueni County',
                        totalRequisitions: 10,
                    }}
                    open={bulkActionsModalOpen.open}
                    onClose={setBulkActionsModalOpen}
                    onAction={handleAction}
                    actionType={bulkActionsModalOpen.actionType}
                />
            </div>
        </div>
    );
}
