'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import DashboarEmployeeTable from '@/components/features/facility/health/employee/dashboard-employee-table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search } from 'lucide-react';
import { FilterIcon } from '@/assets/svgs';
import { FacilityEmployee } from '@/types/types';

import { ROUTES } from '@/lib/constants/routes';
import Loader from '@/components/ui/loader';
import { useGetFacilityEmployeeQuery } from '@/store/api-slices/facility/health/employee-api';

const PAGE_LIMIT = 5;

export default function DashboardEmployeerManagementPage() {
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // Debounce search input
    useEffect(() => {
        const handler = setTimeout(() => setDebouncedSearch(search), 500);
        return () => clearTimeout(handler);
    }, [search]);

    const currentPage = Number(searchParams.get('page')) || 1;

    const { data, isLoading, isFetching } = useGetFacilityEmployeeQuery({
        page: currentPage,
        limit: PAGE_LIMIT,
        search: debouncedSearch,
    });

    const handleSearchChange = (e: any) => {
        const newSearch = e.target.value;
        setSearch(newSearch);

        // Update URL parameters: set search query and reset page to 1
        const params = new URLSearchParams(searchParams);
        if (newSearch) {
            params.set('search', newSearch);
        } else {
            params.delete('search');
        }
        params.set('page', '1');
        router.push(`${pathname}?${params.toString()}`);
    };

    // Handle edit action
    const onEdit = (id: string) => {
        router.push(
            `${ROUTES.facility.dashboard('1').management.employee}/${id}`,
        );
    };

    return (
        <div>
            <div className="container pt-10">
                <div className="flex w-full flex-col items-center justify-center space-y-4 md:flex-row md:items-end md:space-y-0">
                    <div className="w-full text-center md:text-left">
                        <h1 className="text-2xl font-bold">
                            Employee Management
                        </h1>
                        <p className="font-semibold text-gray-500">
                            Health Professionals
                        </p>
                    </div>
                    <Button
                        className="w-full md:w-auto"
                        onClick={() =>
                            router.push(
                                `${ROUTES.facility.dashboard('1').management.employee}/new`,
                            )
                        }
                    >
                        <Plus strokeWidth={2.5} />
                        <span>Add</span>
                    </Button>
                </div>

                <div className="ml-auto mt-3 flex w-full flex-col items-stretch justify-end space-y-4 md:flex-row md:space-y-0">
                    <Input
                        className="h-[40px] w-full bg-white md:w-[400px]"
                        placeholder="Search by License Number"
                        startIcon={Search}
                        value={search}
                        onChange={handleSearchChange}
                    />
                    <Button
                        variant="outline"
                        className="flex h-[40px] w-auto flex-row items-center md:ml-3 md:w-[100px]"
                    >
                        <FilterIcon />
                        <span>Filter</span>
                    </Button>
                </div>

                <section className="mt-6">
                    <h2 className="mb-3 font-bold capitalize text-black">
                        All Employees
                    </h2>
                    <Loader visible={isLoading || isFetching} />
                    {data && data.success && data.data && (
                        <DashboarEmployeeTable
                            data={data.data as FacilityEmployee[]}
                            onEdit={onEdit}
                            pagination={{
                                page: data.currentPage,
                                pageSize: PAGE_LIMIT,
                                totalCount: data.totalItems,
                            }}
                        />
                    )}
                </section>
            </div>
        </div>
    );
}
