'use client';
import { SubCountyRequisitionTable } from '@/components/features/requisition/subcounty-requisitions-table';
import { Button } from '@/components/ui/button';
import Loader from '@/components/ui/loader';
import { useGetRequisitionsQuery } from '@/store/api-slices/facility/requisitions/api';
import { useSearchParams } from 'next/navigation';

export default function Page() {
    const searchParams = useSearchParams();

    const { data: requisitionsData, isLoading } = useGetRequisitionsQuery({
        workflow_state: searchParams.get('filter_workflow_state') || undefined,
        from_date: searchParams.get('filter_dateRange_from') || undefined,
        to_date: searchParams.get('filter_dateRange_to') || undefined,
        search: searchParams.get('search') || undefined,
    });

    return (
        <div>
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
                        <p className="text-sm font-medium">
                            Device Requisitions: 12
                        </p>
                    </div>
                    <Button disabled variant={'outlinePrimary'} size={'sm'}>
                        Export Distribution Summary
                    </Button>
                </div>
                <Loader visible={isLoading} />
                <SubCountyRequisitionTable
                    data={requisitionsData?.data.data || []}
                />
            </div>
        </div>
    );
}
