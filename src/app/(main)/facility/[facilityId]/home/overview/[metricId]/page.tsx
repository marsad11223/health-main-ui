'use client';
import DashboardStatsOverviewTable from '@/components/features/dashboard/overview/stats-overview-table';
import Loader from '@/components/ui/loader';
import { useGetMetricsOverviewQuery } from '@/store/api-slices/dashboard-overview/dashboard-overview-api';
import { useSearchParams } from 'next/navigation';
import { cn } from '@/lib/utils';
import { SearchInput } from '@/components/common/search-input';
import { Button } from '@/components/ui/button';
import { DownloadCloud, ListFilter } from 'lucide-react';
import { useState } from 'react';

export default function DashboardHomePage() {
    const searchParams = useSearchParams();
    const [currentView, setCurrentView] = useState('view all');

    const { data, isLoading, isFetching, isError } = useGetMetricsOverviewQuery(
        {
            metric: 'healthProfessionals',
            search: searchParams.get('search') ?? '',
            licensed:
                currentView === 'view all'
                    ? undefined
                    : currentView === 'licensed'
                      ? 'true'
                      : 'false',
        },
    );

    return (
        <div className="container pt-4 md:pt-10">
            <div>
                <h1 className="text-2xl font-bold">Dashboard Overview</h1>
                <p className="font-semibold text-gray-500">
                    Here is a visual overview of HealthPro
                </p>
            </div>

            <div className="mt-11">
                {isLoading ? (
                    <Loader visible={true} />
                ) : (
                    !isError && (
                        <DashboardStatsOverviewTable
                            loading={isFetching}
                            data={data?.data ?? []}
                        >
                            <div className="flex justify-between pb-4">
                                <div>
                                    <h2 className="text-lg font-semibold">
                                        Health Professionals
                                    </h2>
                                    <p className="text-sm">
                                        View all your health professionals
                                    </p>
                                </div>
                                <div>
                                    <Button
                                        size={'sm'}
                                        variant={'outline'}
                                        onClick={() => {}}
                                    >
                                        <DownloadCloud strokeWidth={2.5} />
                                        <span>Download Report</span>
                                    </Button>
                                </div>
                            </div>
                            <hr />
                            <div className="flex justify-between py-4">
                                <div className="relative z-0 col-span-full grid h-9 grid-cols-3 overflow-hidden rounded-lg border shadow-sm sm:col-span-2">
                                    {['view all', 'licensed', 'unlicensed'].map(
                                        (view, index) => (
                                            <button
                                                key={view}
                                                type="button"
                                                onClick={() =>
                                                    setCurrentView(view)
                                                }
                                                className={cn(
                                                    'px-4 capitalize duration-200',
                                                    {
                                                        'border-l': index > 0,
                                                    },
                                                    {
                                                        'bg-gray-100 text-gray-900':
                                                            currentView ===
                                                            view,
                                                    },
                                                )}
                                            >
                                                {view}
                                            </button>
                                        ),
                                    )}
                                </div>

                                <div className="flex items-center gap-3">
                                    <SearchInput className="h-9" />
                                    <Button
                                        size={'sm'}
                                        variant={'outline'}
                                        onClick={() => {}}
                                    >
                                        <ListFilter strokeWidth={2.5} />
                                        <span>Filter</span>
                                    </Button>
                                </div>
                            </div>
                        </DashboardStatsOverviewTable>
                    )
                )}
            </div>
        </div>
    );
}
