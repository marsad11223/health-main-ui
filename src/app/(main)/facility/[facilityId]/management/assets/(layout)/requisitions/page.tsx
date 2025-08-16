'use client';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { File } from '@/assets/svgs';
import { Plus, Upload } from 'lucide-react';
import { eventBus } from '@/app/utils/event-bus';
import RequisitionAddDialog from '@/components/features/requisition/requisition-add-dialog';
import { RequisitionsTable } from '@/components/features/requisition/facility-requsiition-table';
import { useSearchParams } from 'next/navigation';
import ActiveFilters from '@/components/common/Active-filters';
import Loader from '@/components/ui/loader';
import {
    useGetRequisitionsQuery,
    useGetFilterItemsNamesQuery,
} from '@/store/api-slices/facility/requisitions/api';
import { useDispatch } from 'react-redux';
import { setFilterOptions } from '@/store/api-slices/filters-slice';

const TABS = [
    'All Requisitions',
    'Pending Requisitions',
    'Approved Requisitions',
    'Pending Fulfillment',
    'Fulfilled Requisitions',
    'Declined Requisitions',
];

const Page = () => {
    const [currentTab, setCurrentTab] = useState(TABS[0]);
    const [addDialogOpen, setAddDialogOpen] = useState(false);
    const searchParams = useSearchParams();
    const dispatch = useDispatch();

    const { data, isLoading, isFetching } = useGetRequisitionsQuery({
        search: searchParams.get('search') || undefined,
        status: currentTab === 'All Requisitions' ? undefined : currentTab,
        workflow_state: searchParams.get('filter_workflow_state') || undefined,
        from_date: searchParams.get('filter_dateRange_from') || undefined,
        to_date: searchParams.get('filter_dateRange_to') || undefined,
    });

    const { data: deviceNamesData } = useGetFilterItemsNamesQuery();

    useEffect(() => {
        const handleOpenDialog = () => {
            setAddDialogOpen(true);
        };

        eventBus.listen('addAsset', handleOpenDialog);

        return () => {
            eventBus.remove('addAsset', handleOpenDialog);
        };
    }, []);

    useEffect(() => {
        if (deviceNamesData?.data) {
            const options = deviceNamesData.data.map((name: string) => ({
                label: name,
                value: name,
            }));

            dispatch(
                setFilterOptions({
                    key: 'itemName',
                    options: options,
                }),
            );
        }
    }, [dispatch, deviceNamesData]);

    if (isLoading || isFetching) {
        return (
            <div className="flex items-center justify-center py-6">
                <Loader visible />
            </div>
        );
    }

    return (
        <div className="space-y-5">
            <div className="flex w-min overflow-hidden rounded-lg border bg-white">
                {TABS.map((tab) => (
                    <Button
                        key={tab}
                        className="rounded-none"
                        variant={currentTab === tab ? 'default' : 'ghost'}
                        onClick={() => setCurrentTab(tab)}
                    >
                        {tab}
                    </Button>
                ))}
            </div>

            <ActiveFilters />

            <h3 className="text-lg font-bold text-gray-900">{currentTab}</h3>

            <div>
                {!isLoading && !isFetching && !data ? (
                    <div className="my-24 flex flex-col items-center justify-center gap-2">
                        <File className="h-28" />
                        <h2 className="text-lg font-semibold">
                            No Requisitions Found
                        </h2>
                        <p className="max-w-96 text-center text-gray-600">
                            All incoming requisitions will be displayed here.
                        </p>
                        <div className="mt-8 flex items-center gap-2">
                            <Button onClick={() => {}} variant={'outline'}>
                                <Upload />
                                <span>Bulk Upload</span>
                            </Button>
                            <Button onClick={() => {}}>
                                <Plus />
                                <span>Add</span>
                            </Button>
                        </div>
                    </div>
                ) : (
                    <RequisitionsTable
                        data={data?.data?.data}
                        pagination={data?.data.pagination}
                    />
                )}
            </div>

            {/* Dialogs */}

            <RequisitionAddDialog
                openDialog={addDialogOpen}
                setOpenDialog={setAddDialogOpen}
            />
        </div>
    );
};

export default Page;
