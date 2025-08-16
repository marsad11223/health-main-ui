'use client';
import { FacilityEmployee } from '@/types/types';
import { useGetFacilityEmployeeQuery } from '@/store/api-slices/facility/health/employee-api';
import { useRouter, useSearchParams } from 'next/navigation';
import { ROUTES } from '@/lib/constants/routes';
import Loader from '@/components/ui/loader';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import DashboardEmployeeTable from '@/components/features/facility/health/employee/dashboard-employee-table';
import { useEffect, useState } from 'react';
import { eventBus } from '@/app/utils/event-bus';
import EmployeeConfirmationModal from '@/components/features/facility/health/employee/employee-confirmation-modal';
import EmployeeAddModal from '@/components/features/facility-owner/Personnel/health-professionals/employee-add-Modal';
import ActiveFilters from '@/components/common/Active-filters';

const PAGE_LIMIT = 10;
export default function FacilitiesHealthProfessionalsManagement() {
    const router = useRouter();

    const searchParams = useSearchParams();
    const page = searchParams.get('page');
    const search = searchParams.get('search');

    const filters: Record<string, string | string[]> = {};
    searchParams.forEach((value, key) => {
        if (key.startsWith('filter_')) {
            const filterKey = key.replace('filter_', ''); // Remove prefix
            filters[filterKey] = value.includes(',') ? value.split(',') : value; // Handle multiple values
        }
    });
    const [showAdd, setShowAdd] = useState(false);
    const [showFormModal, setShowFormModal] = useState(false);

    const { data, isLoading, isFetching } = useGetFacilityEmployeeQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: search ?? undefined,
    });

    // Handle edit action
    const onEdit = (id: string) => {
        router.push(
            `${ROUTES.facility.dashboard('1').management.health.healthDetails}/${id}`,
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
            <h2 className="mb-3 font-bold capitalize text-black">
                All Health Professionals
            </h2>
            <Loader visible={isLoading || isFetching} />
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
                                    //setShowAdd(true);
                                }}
                            >
                                <Plus strokeWidth={2.5} />
                                <span>Add</span>
                            </Button>
                        }
                    />
                )}

            {data && data.success && data.data && data.data.length > 0 && (
                <DashboardEmployeeTable
                    data={data.data as FacilityEmployee[]}
                    onEdit={onEdit}
                    pagination={{
                        page: data.currentPage,
                        pageSize: PAGE_LIMIT,
                        totalCount: data.totalItems,
                    }}
                />
            )}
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
