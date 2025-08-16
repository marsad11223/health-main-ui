'use client';
import { File } from '@/assets/svgs';
import dynamic from 'next/dynamic';
import VerifyHealthFacilityDialog from '@/components/common/verify-facility';
import { DataTable } from '@/components/common/data-table';
import { EmptyState } from '@/components/common/empty-state';
import { OTPVerificationModal } from '@/components/common/otp-verify';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants/routes';
import { getFiltersFromSearchParams } from '@/lib/utils';
import { useGetFacilitiesQuery } from '@/store/api-slices/facility-owner/health/facility-api';
import { Plus } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const FacilityDetailsConfirmation = dynamic(
    () =>
        import(
            '@/components/features/facility-owner/facility/health-facility/facility-detail-confirmation'
        ),
    { ssr: false },
);

// const AddFacilitiesFormModal = dynamic(
//     () =>
//         import(
//             '@/components/features/facility-owner/facility/health-facility/common/facilities-form-modal'
//         ),
//     { ssr: false },
// );

export default function FacilityOwnerHealthFacilities({
    showAdd,
    setShowAdd,
}: {
    showAdd: boolean;
    setShowAdd: (showAdd: boolean) => void;
}) {
    const router = useRouter();

    const PAGE_LIMIT = 10;
    const searchParams = useSearchParams();
    const page = searchParams.get('page');
    const search = searchParams.get('search');
    const filters = getFiltersFromSearchParams(searchParams);

    const [showOTPModal, setShowOTPModal] = React.useState(false);
    const [showFormModal, setShowFormModal] = React.useState(true);

    const { data, isLoading, isFetching } = useGetFacilitiesQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        search: search || '',
        filters,
    });

    const handleView = (data: any) => {
        router.push(
            `${ROUTES.facilityOwner.dashboard('1').management.facility}/${data.id}`, // TODO: chaneg the id
        );
    };

    const facilityColumns = [
        { accessorKey: 'facilityName', header: 'Facility Name' },
        { accessorKey: 'kephLevel', header: 'KEPH Level' },
        { accessorKey: 'facilityType', header: 'Facility Type' },
        {
            id: 'action',
            header: 'Action',
            cell: ({ row }: { row: any }) => (
                <Button size={'sm'} onClick={() => handleView(row.original)}>
                    View
                </Button>
            ),
            enableSorting: false,
            enableHiding: false,
        },
    ];

    return (
        <section>
            <h2 className="mb-3 font-bold capitalize text-black">
                All Facilities
            </h2>

            {!isLoading && !isFetching && !data && (
                <EmptyState
                    title="NO Departments"
                    description="Click on '+Add' to enter new Departments details"
                    icon={<File width={60} />}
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

            {data && data.success && data.data!.length > 0 && (
                <DataTable
                    data={data?.data || []}
                    columns={facilityColumns || []}
                    pagination={{
                        page: 1,
                        pageSize: 10,
                        totalCount: 1,
                    }}
                />
            )}

            <VerifyHealthFacilityDialog
                open={showAdd}
                onOpenChange={setShowAdd}
                onAccept={() => setShowOTPModal(true)}
            />

            <OTPVerificationModal
                open={showOTPModal}
                onOpenChange={setShowOTPModal}
                onSuccess={() => setShowFormModal(true)}
            />

            <FacilityDetailsConfirmation
                open={showFormModal}
                onOpenChange={setShowFormModal}
                onProceed={() => {
                    setShowFormModal(false);
                    toast.success('Facility added successfully!');
                }}
            />

            {/* <AddFacilitiesFormModal
                open={showAddForm}
                onOpenChange={setShowAddForm}
                title="Add Facilities"
            /> */}
        </section>
    );
}
