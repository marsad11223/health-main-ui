'use client';
import Loader from '@/components/ui/loader';
import { useParams, useSearchParams } from 'next/navigation';
import { cn, getFiltersFromSearchParams } from '@/lib/utils';
import { SearchInput } from '@/components/common/search-input';
import { Button } from '@/components/ui/button';
import { DownloadCloud } from 'lucide-react';
import { useState } from 'react';
import DashboardStatsOverviewTable from '@/components/features/moh/overview/stats-overview-table';
import { useGetMohMetricsOverviewQuery } from '@/store/api-slices/moh/overview-api';
import {
    DataFilterModal,
    DataFilterOption,
} from '@/components/common/data-filter-modal';
import { StatusBadge } from '@/components/common/status-badge';

export default function DashboardHomePage() {
    const params = useParams();
    const matrics = params?.id;

    const searchParams = useSearchParams();
    const filters = getFiltersFromSearchParams(searchParams);
    const [currentView, setCurrentView] = useState('view all');

    const { data, isLoading, isFetching, isError } =
        useGetMohMetricsOverviewQuery({
            metric: Array.isArray(params?.id) ? params.id[0] : params?.id || '',
            search: searchParams.get('search') ?? '',
            filters,
            licensed:
                currentView === 'view all'
                    ? undefined
                    : currentView === 'licensed'
                      ? 'true'
                      : 'false',
        });

    console.log(data, 'data');

    const filterOptions: Record<string, DataFilterOption<any>[]> = {
        healthFacilities: [
            {
                label: 'Facility type',
                key: 'name',
                options: [
                    {
                        label: 'John Doe',
                        value: 'John Doe',
                    },
                ],
            },
            {
                label: 'KEPH Level',
                key: 'KEPHlevel',
                options: [
                    {
                        label: 'Level 1',
                        value: 'Level 1',
                    },
                ],
            },
            {
                label: 'Country',
                key: 'country',
                options: [
                    {
                        label: 'Nairobi',
                        value: 'Nairobi',
                    },
                ],
            },
        ] as DataFilterOption<any>[],
        healthProfessionals: [
            {
                label: 'Profession',
                key: 'profession',
                options: [
                    {
                        label: 'Doctor',
                        value: 'Doctor',
                    },
                    {
                        label: 'Nurse',
                        value: 'Nurse',
                    },
                ],
            },
            {
                label: 'Country',
                key: 'country',
                options: [
                    {
                        label: 'Nairobi',
                        value: 'Nairobi',
                    },
                ],
            },
        ] as DataFilterOption<any>[],
    };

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
                            data={data.data ?? []}
                            pagination={{
                                page: data.currentPage,
                                pageSize: 5,
                                totalCount: data.totalItems,
                            }}
                            overviewId={
                                Array.isArray(params?.id)
                                    ? params.id[0]
                                    : params?.id || ''
                            }
                        >
                            <div className="flex justify-between pb-4">
                                <div>
                                    <div className="flex items-center justify-start gap-1">
                                        <h2 className="text-lg font-semibold">
                                            {matrics === 'healthFacilities'
                                                ? 'Health Facilities'
                                                : 'Health Professionals'}
                                        </h2>

                                        <StatusBadge variant={'primary'}>
                                            <p className="text-xs">
                                                {matrics === 'healthFacilities'
                                                    ? 'Healthcare Facilities'
                                                    : '2,420 Licensed professionals'}
                                            </p>
                                        </StatusBadge>
                                    </div>

                                    <p className="text-sm">
                                        View all Health Facilities and
                                        statistics in the country{' '}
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

                                    <DataFilterModal
                                        filters={
                                            filterOptions[
                                                Array.isArray(matrics)
                                                    ? matrics[0]
                                                    : matrics || ''
                                            ]
                                        }
                                    />
                                </div>
                            </div>
                        </DashboardStatsOverviewTable>
                    )
                )}
            </div>
        </div>
    );
}
