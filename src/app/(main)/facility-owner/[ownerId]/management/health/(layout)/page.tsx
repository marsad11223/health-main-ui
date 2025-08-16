'use client';
import { AffiliationRecord, FacilityEmployee } from '@/types/types';
import { useRouter, useSearchParams } from 'next/navigation';
import { ROUTES } from '@/lib/constants/routes';
import Loader from '@/components/ui/loader';
import DashboarEmployeeTable from '@/components/features/facility/health/employee/dashboard-employee-table';
import { EmptyState } from '@/components/common/empty-state';
import { File, FileWhiteIcon } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import EmployeeConfirmationModal from '@/components/features/facility/health/employee/employee-confirmation-modal';
import { useEffect, useState } from 'react';
import {
    useGetFacilityOwnerEmployeeQuery,
    useGetFacilityOwnerAffiliationRecordQuery,
} from '@/store/api-slices/facility-owner/health/employee-api';
import EmployeeAddModal from '@/components/features/facility-owner/Personnel/health-professionals/employee-add-Modal';
import { getFiltersFromSearchParams } from '@/lib/utils';
import { eventBus } from '@/app/utils/event-bus';
import FilterTabs from '@/components/common/filter-tabs';
import AffiliationRecordTable from '@/components/features/facility/health/employee/affiliation-record-table';
import ActiveFilters from '@/components/common/Active-filters';

const TABS = [
    { label: 'All Health Professionals', value: 'all' },
    { label: 'Affiliation Record', value: 'affiliationRecord' },
];
const PAGE_LIMIT = 10;
export default function FacilitiesHealthProfessionalsManagement() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const page = searchParams.get('page');
    const search = searchParams.get('search');
    const filters = getFiltersFromSearchParams(searchParams);
    const [showAdd, setShowAdd] = useState(false);
    const [currentTab, setCurrentTab] = useState(TABS[0].value);
    const [showFormModal, setShowFormModal] = useState(false);

    // Fetch Health Professionals
    const { data, isLoading, isFetching } = useGetFacilityOwnerEmployeeQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: search ?? undefined,
    });
    const { data: affiliationData } = useGetFacilityOwnerAffiliationRecordQuery(
        {
            page: page ? Number(page as string) : 1,
            limit: PAGE_LIMIT,
            filters,
            search: search ?? undefined,
        },
    );

    // Handle edit action
    const onEdit = (id: string) => {
        router.push(
            `${ROUTES.facilityOwner.dashboard('1').management.employeeDetails}/${id}`,
        );
    };
    useEffect(() => {
        const handleShowAdd = () => {
            setShowAdd((prev) => !prev);
        };

        eventBus.listen('showAdd', handleShowAdd);

        return () => {
            eventBus.remove('showAdd', handleShowAdd);
        };
    }, []);
    return (
        <section>
            <Loader visible={isLoading || isFetching} />

            <FilterTabs
                tabs={TABS}
                activeTab={currentTab}
                onTabChange={setCurrentTab}
            />
            <div className="mb-3 flex items-center justify-between">
                <h2 className="font-bold capitalize text-black">
                    {currentTab === 'all'
                        ? 'All Health Professionals'
                        : 'Affiliation Record'}
                </h2>
                {currentTab === 'affiliationRecord' && (
                    <div className="flex justify-end">
                        <Button
                            onClick={() =>
                                router.push(
                                    ROUTES.facilityOwner.dashboard('1')
                                        .management.health.affiliationReport,
                                )
                            }
                        >
                            <FileWhiteIcon className="!size-5" />
                            <span>Generate Facility Affiliation Report</span>
                        </Button>
                    </div>
                )}
            </div>
            <ActiveFilters />
            {!isLoading &&
                !isFetching &&
                (!data || (data && data.data?.length === 0)) && (
                    <EmptyState
                        title="No Health Professional Found"
                        description="Click on “+ Add ” to input new Employees and their details"
                        icon={<File className="size-40" />}
                        button={
                            <Button
                                onClick={() => {
                                    setShowAdd(true);
                                }}
                            >
                                <Plus strokeWidth={2.5} />
                                <span>Add</span>
                            </Button>
                        }
                    />
                )}

            {currentTab === 'all' &&
                data &&
                data.success &&
                data.data &&
                data.data.length > 0 && (
                    <DashboarEmployeeTable
                        data={data.data as FacilityEmployee[]}
                        onEdit={onEdit}
                        module="facility-owner"
                        pagination={{
                            page: data.currentPage,
                            pageSize: PAGE_LIMIT,
                            totalCount: data.totalItems,
                        }}
                    />
                )}
            {currentTab === 'affiliationRecord' &&
                affiliationData &&
                affiliationData.success &&
                affiliationData.data &&
                affiliationData.data.length > 0 && (
                    <AffiliationRecordTable
                        data={affiliationData.data as AffiliationRecord[]}
                        module="facility-owner"
                        pagination={{
                            page: affiliationData.currentPage,
                            pageSize: PAGE_LIMIT,
                            totalCount: affiliationData.totalItems,
                        }}
                    />
                )}

            {/* Confirmation Modal */}
            <EmployeeConfirmationModal
                title="Add a Health Professional"
                open={showAdd}
                onOpenChange={setShowAdd}
                setShowFormModal={setShowFormModal}
            />

            <EmployeeAddModal
                title="Add Health Professional"
                open={showFormModal}
                onOpenChange={setShowFormModal}
            />
        </section>
    );
}
