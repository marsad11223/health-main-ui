'use client';
import { FacilityEmployee } from '@/types/types';
import { useGetFacilityRMAQuery } from '@/store/api-slices/facility/health/employee-api';
import { useSearchParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import RMATable from '@/components/features/facility/health/employee/rma-table';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import RMAModal from '@/components/features/facility-owner/facility/health-facility/common/rma-form-modal';
import { useState } from 'react';

const PAGE_LIMIT = 5;
export default function RmaManagement() {
    const [showAdd, setShowAdd] = useState(false);
    const [formId, setformId] = useState('');

    const pathname = usePathname();
    const currentPath = pathname ? pathname.split('/').pop() : '';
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
    const { data, isLoading, isFetching } = useGetFacilityRMAQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: search ?? undefined,
    });

    // Handle edit action
    const onEdit = (id: any) => {
        setformId(id);
        setShowAdd(true);
    };

    return (
        <section>
            <h2 className="mb-3 font-bold capitalize text-black">
                RMA Overview
            </h2>
            <div className="mb-6 mt-4">
                {/* Tabs */}
                <div className="flex w-min overflow-hidden rounded-lg border bg-white">
                    <Button
                        asChild
                        className="rounded-none"
                        size={'sm'}
                        variant={currentPath === 'rma' ? 'default' : 'ghost'}
                    >
                        <Link href={'rma'}>All</Link>
                    </Button>
                    <Button
                        size={'sm'}
                        asChild
                        className="rounded-none"
                        variant={
                            currentPath === 'submitted' ? 'default' : 'ghost'
                        }
                    >
                        <Link href={''}>Submitted</Link>
                    </Button>
                    <Button
                        size={'sm'}
                        asChild
                        className="rounded-none"
                        variant={
                            currentPath === 'overdue' ? 'default' : 'ghost'
                        }
                    >
                        <Link href={''}>Overdue</Link>
                    </Button>
                </div>
            </div>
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
                <RMATable
                    data={data.data as FacilityEmployee[]}
                    onEdit={onEdit}
                    pagination={{
                        page: data.currentPage,
                        pageSize: PAGE_LIMIT,
                        totalCount: data.totalItems,
                    }}
                />
            )}
            <RMAModal
                title=""
                id={formId}
                open={showAdd}
                onOpenChange={setShowAdd}
            />
        </section>
    );
}
