// import { ActionDropdown } from '@/components/common/action-dropdown';
import React from 'react';
import { SubCountyCard } from './requisition-subCounty-card';
import { PaginationWithLinks } from '@/components/common/pagination-with-links';
import RequisitionsModal from './requisitions-modal';
import { toast } from 'sonner';
import { Separator } from '@/components/ui/separator';
import { RequisitionSubCounty } from '@/types/types';
import { useSearchParams } from 'next/navigation';

type Props = {
    subCountiesReqResponse?: RequisitionSubCounty;
    currentPage: number;
    pageSize: number;
    totalCount?: number;
    countyName?: string; // Optional prop for county name, default is 'Makueni County'
};

const RequisitionSubCountyBox = ({
    subCountiesReqResponse,
    currentPage,
    pageSize,
    totalCount = 0,
}: Props) => {
    const searchParams = useSearchParams();
    const [bulkActionsModalOpen, setBulkActionsModalOpen] = React.useState<{
        open: boolean;
        actionType: 'approve' | 'decline' | null;
    }>({
        open: false,
        actionType: null,
    });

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

    if (
        !subCountiesReqResponse?.sub_counties ||
        subCountiesReqResponse.sub_counties.length === 0
    ) {
        return (
            <div className="rounded-lg bg-white p-4 py-6 text-center shadow-sm">
                <h2 className="py-3 text-xl font-bold text-gray-800">
                    No Sub-Counties Found
                </h2>
                <p className="text-xs text-gray-600">
                    There are no sub-counties available.
                </p>
            </div>
        );
    }

    return (
        <section>
            <div className="flex items-start justify-between">
                <div className="inline-block space-y-2 rounded-lg border border-[#B2DDFF] bg-blue-50 p-2 text-sm text-[#175CD3]">
                    <h2 className="font-bold">County Aggregation:</h2>
                    <p>
                        Total Sub-Counties:{' '}
                        {subCountiesReqResponse?.total_sub_counties}
                    </p>{' '}
                    <p>
                        Total Requisitions:{' '}
                        {subCountiesReqResponse?.total_requisitions}{' '}
                    </p>
                    <Separator className="my-5" />
                    <h2 className="font-bold">Item Summary:</h2>
                    {subCountiesReqResponse?.items_summary?.map(
                        (item: any, index: number) => (
                            <p key={item.item_name + index}>
                                {item.item_name}: {item.total_requested}
                            </p>
                        ),
                    )}
                </div>

                {/* <ActionDropdown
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
                /> */}
            </div>

            <div className="mt-2 grid grid-cols-1 gap-6 pt-4 sm:grid-cols-2 md:grid-cols-3">
                {subCountiesReqResponse?.sub_counties?.map(
                    (subCounty: RequisitionSubCounty['sub_counties'][0]) => (
                        <SubCountyCard
                            key={subCounty?.sub_county_id}
                            name={subCounty?.sub_county_name || '--'}
                            requisitions={subCounty?.total_requisitions || 0}
                            devicesRequested={
                                subCounty?.total_devices_requested || 0
                            }
                            facilities={subCounty?.requested_facilities || 0} // Assuming a static value for facilities, replace with actual data if available
                            approved={subCounty?.approved || 0}
                            pending={subCounty?.pending || 0}
                            declined={subCounty?.rejected || 0}
                            viewLink={`/moh/1/programs/uhc/requisitions/sub-county/${subCounty?.sub_county_id}?county=${searchParams.get(
                                'county',
                            )}`}
                        />
                    ),
                )}
            </div>
            <div className="mt-5">
                <PaginationWithLinks
                    page={currentPage}
                    pageSize={pageSize}
                    totalCount={totalCount}
                />{' '}
            </div>
            <RequisitionsModal
                data={{
                    countyName: 'Makueni County',
                    totalRequisitions: 10,
                }}
                open={bulkActionsModalOpen?.open}
                onClose={() =>
                    setBulkActionsModalOpen((prev) => ({
                        ...prev,
                        open: false,
                        actionType: null,
                    }))
                }
                onAction={handleAction}
                actionType={bulkActionsModalOpen?.actionType}
            />
        </section>
    );
};

export default RequisitionSubCountyBox;
