'use client';
import dynamic from 'next/dynamic';
import { FacilityEmployee } from '@/types/types';
import { useRouter, useSearchParams } from 'next/navigation';
import { ROUTES } from '@/lib/constants/routes';
import Loader from '@/components/ui/loader';
import DashboarEmployeeTable from '@/components/features/facility/health/employee/dashboard-employee-table';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useGetFacilityOwnerEmployeeQuery } from '@/store/api-slices/facility-owner/health/employee-api';
import { getFiltersFromSearchParams } from '@/lib/utils';
import { VerifyUser } from '@/components/common/verify-concent';
import { OTPVerificationModal } from '@/components/common/otp-verify';

const EmployeeAddModal = dynamic(
    () =>
        import(
            '@/components/features/facility-owner/Personnel/health-professionals/employee-add-Modal'
        ),
    { ssr: false },
);

const PAGE_LIMIT = 10;
export default function PersonnelHealthProfessionalsManagement({
    showAdd,
    setShowAdd,
}: {
    showAdd: boolean;
    setShowAdd: (showAdd: boolean) => void;
}) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const page = searchParams.get('page');
    const search = searchParams.get('search');
    const filters = getFiltersFromSearchParams(searchParams);

    const [showFormModal, setShowFormModal] = useState(false);
    const [showVerifyModal, setShowVerifyModal] = useState(false);

    // Fetch Health Professionals
    const { data, isLoading, isFetching } = useGetFacilityOwnerEmployeeQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: search ?? undefined,
    });

    // Handle edit action
    const onEdit = (id: string) => {
        router.push(
            `${ROUTES.facilityOwner.dashboard('1').management.employeeDetails}/${id}`,
        );
    };

    return (
        <section>
            <h2 className="mb-3 font-bold capitalize text-black">
                All Health Professionals
            </h2>
            <Loader visible={isLoading || isFetching} />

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

            {data && data.success && data.data && data.data.length > 0 && (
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

            <VerifyUser
                title="Verify Health Professional"
                open={showAdd}
                onOpenChange={setShowAdd}
                onSubmit={() => {
                    setShowVerifyModal(true);
                    setShowAdd(false);
                }}
            />

            <OTPVerificationModal
                open={showVerifyModal}
                onOpenChange={setShowVerifyModal}
                onSuccess={() => {
                    setShowFormModal(true);
                }}
            />

            <EmployeeAddModal
                title="Add Health Professional"
                open={showFormModal}
                onOpenChange={setShowFormModal}
            />
        </section>
    );
}
