'use client';
import { File } from '@/assets/svgs';
import { DataTable } from '@/components/common/data-table';
import { EmptyState } from '@/components/common/empty-state';
import FacilitiesFormModal from '@/components/features/health/facility-owner/facilities/facilities-form-modal';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants/routes';
import { useGetFacilitiesQuery } from '@/store/api-slices/facility-owner/health/facility-api';
import { Plus } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import React from 'react';

const HealthFacilities = () => {
    const router = useRouter();

    const PAGE_LIMIT = 10;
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
    const [showAdd, setShowAdd] = React.useState(false);

    const { data, isLoading, isFetching } = useGetFacilitiesQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        search: search || '',
        filters,
    });

    const handleView = (data: any) => {
        router.push(
            `${ROUTES.facilityOwner.dashboard('1').management.health.health}/facility/${data.id}`, // TODO: chaneg the id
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
            <FacilitiesFormModal
                open={showAdd}
                onOpenChange={setShowAdd}
                title="Add Facilities"
            />
        </section>
    );
};

export default HealthFacilities;
