'use client';
import AffiliationRecordTable from '@/components/features/facility/health/employee/affiliation-record-table';
import { Button } from '@/components/ui/button';
import Loader from '@/components/ui/loader';
import { getFiltersFromSearchParams } from '@/lib/utils';
import { useGetFacilityOwnerAffiliationRecordQuery } from '@/store/api-slices/facility-owner/health/employee-api';
import { AffiliationRecord } from '@/types/types';
import { ArrowLeft, CloudDownload } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import React from 'react';

const PAGE_LIMIT = 7;
const AffiliationReport = () => {
    const searchParams = useSearchParams();
    const page = searchParams.get('page');
    const search = searchParams.get('search');
    const filters = getFiltersFromSearchParams(searchParams);
    const router = useRouter();
    const { data, isLoading, isFetching } =
        useGetFacilityOwnerAffiliationRecordQuery({
            page: page ? Number(page as string) : 1,
            limit: PAGE_LIMIT,
            filters,
            search: search ?? undefined,
        });
    return (
        <div className="container pt-4 md:pt-10">
            <div className="mb-2 flex items-end justify-between">
                <div className="flex items-start gap-3">
                    <ArrowLeft
                        className="cursor-pointer"
                        onClick={() => router.back()}
                    />
                    <div>
                        <h1 className="text-2xl font-bold">
                            Affiliation Report
                        </h1>
                        <p className="font-medium text-gray-500 md:font-semibold">
                            Here is a visual overview of Health Facility
                            Affiliations
                        </p>
                    </div>
                </div>
                <Button variant="outline">
                    <CloudDownload strokeWidth={2.5} />
                    Download Report
                </Button>
            </div>
            <Loader visible={isLoading || isFetching} />
            {data && data.success && data.data && data.data.length > 0 && (
                <AffiliationRecordTable
                    data={data.data as AffiliationRecord[]}
                    module="facility-owner"
                    pagination={{
                        page: data.currentPage,
                        pageSize: PAGE_LIMIT,
                        totalCount: data.totalItems,
                    }}
                >
                    <h3 className="text-xl font-bold">
                        Community Health Partner Payment Report
                    </h3>
                    <p className="text-md mb-2 flex justify-end font-bold">
                        Date: 21/02/2024
                    </p>
                </AffiliationRecordTable>
            )}
        </div>
    );
};

export default AffiliationReport;
