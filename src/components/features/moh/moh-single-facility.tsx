'use client';

import { Button } from '@/components/ui/button';
import { Mail, PhoneCall } from 'lucide-react';
import { Facility } from './moh-facilities-table';
import Link from 'next/link';
import { FacilityEmployee } from './moh-facilities-employees-table';
import { useGetMOHEmployeesQuery } from '@/store/api-slices/moh/moh-facilities-api';
import { useSearchParams } from 'next/navigation';
import { DataFilterModal } from '@/components/common/data-filter-modal';
import { SearchInput } from '@/components/common/search-input';
import { ColumnDef } from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/checkbox';
import { DataTable } from '@/components/common/data-table';
import { Input } from '@/components/ui/input';
import { TabLink, TabLinks } from '@/components/common/tab-links';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { StatusBadge } from '@/components/common/status-badge';
import { ROUTES } from '@/lib/constants/routes';
import { getFiltersFromSearchParams } from '@/lib/utils';

interface MOHSingleFacilityProps {
    facility: Facility;
    mohId: string | null;
}
const tabs: TabLink[] = [
    {
        title: 'Facility Details',
        key: 'facilityDetails',
    },
    { title: 'Employees', key: 'employees' },
];

const PAGE_LIMIT = 10;

export default function MOHSingleFacility({
    facility,
    mohId,
}: MOHSingleFacilityProps) {
    const searchParams = useSearchParams();
    const page = searchParams.get('page');
    const tabKey = searchParams.get('tab') || 'facilityDetails';
    const filters = getFiltersFromSearchParams(searchParams);

    const facilityDetails = [
        [
            {
                id: 'name',
                label: 'Name',
                placeholder: 'Enter name',
                type: 'text',
                registerName: 'facilityName',
            },
            {
                id: 'address',
                label: 'Address',
                placeholder: 'Enter address',
                type: 'text',
                registerName: 'address',
            },
        ],
        [
            {
                id: 'facilityType',
                label: 'Facility Type',
                placeholder: 'Enter facility type',
                type: 'text',
                registerName: 'facilityType',
            },
            {
                id: 'phone',
                label: 'Phone Number',
                placeholder: 'Enter phone number',
                type: 'text',
                registerName: 'phone',
                icon: PhoneCall,
            },
        ],
        [
            {
                id: 'classification',
                label: 'Facility Classification',
                placeholder: 'Enter classification',
                type: 'text',
                registerName: 'classification',
            },
            {
                id: 'email',
                label: 'Email',
                placeholder: 'Enter email',
                type: 'email',
                registerName: 'email',
                icon: Mail,
            },
        ],
        [
            {
                id: 'owner',
                label: 'Owner',
                placeholder: 'Enter owner',
                type: 'text',
                registerName: 'owner',
            },
        ],
        [
            {
                id: 'category',
                label: 'Category',
                placeholder: 'Enter category',
                type: 'text',
                registerName: 'category',
            },
        ],
        [
            {
                id: 'registration',
                label: 'Registration Number',
                placeholder: 'Enter registration number',
                type: 'text',
                registerName: 'registration',
            },
        ],
        [
            {
                id: 'website',
                label: 'Website',
                placeholder: 'Enter website',
                type: 'url',
                registerName: 'website',
            },
        ],
    ];

    const { data } = useGetMOHEmployeesQuery(
        {
            facilityId: facility.id,
            page: page ? Number(page) : 1,
            limit: PAGE_LIMIT,
            search: searchParams.get('search') || '',
            filters,
        },
        { refetchOnMountOrArgChange: true },
    );

    const columns: ColumnDef<FacilityEmployee>[] = [
        {
            id: 'select',
            header: ({ table }) => (
                <Checkbox
                    checked={
                        table.getIsAllPageRowsSelected() ||
                        (table.getIsSomePageRowsSelected() && 'indeterminate')
                    }
                    onCheckedChange={(value) =>
                        table.toggleAllPageRowsSelected(!!value)
                    }
                    aria-label="Select all"
                />
            ),
            cell: ({ row }) => (
                <Checkbox
                    checked={row.getIsSelected()}
                    onCheckedChange={(value) => row.toggleSelected(!!value)}
                    aria-label="Select row"
                />
            ),
            enableSorting: false,
            enableHiding: false,
        },
        {
            accessorKey: 'licenseNo',
            header() {
                return <div className="whitespace-nowrap">License No</div>;
            },
        },
        {
            accessorKey: 'idNumber',
            header: 'ID Number',
        },
        {
            accessorKey: 'categoryOfPractice',
            header: 'Cadre Type',
        },
        {
            accessorKey: 'role',
            header: 'Role',
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell({ row }) {
                return <StatusBadge>{row.original.status}</StatusBadge>;
            },
        },
        {
            accessorKey: 'action',
            header() {
                return <div className="text-right">Action</div>;
            },
            cell({ row }) {
                return (
                    <div className="flex items-center justify-end">
                        <Link
                            href={`${ROUTES.moh.dashboard(`${mohId}`).facilities}/${row.original.facilityId}/employees/${row.original.id}`}
                        >
                            <Button size={'sm'}>View</Button>
                        </Link>
                    </div>
                );
            },
        },
    ];

    return (
        <>
            <div className="container pt-4 md:pt-10">
                <div className="ml-0 flex items-start justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            {facility.facilityName}
                        </h1>
                        <p className="font-semibold text-gray-500">
                            Detailed view of the health facilities
                        </p>
                    </div>
                </div>

                <Tabs
                    defaultValue={tabKey || 'professionals'}
                    className="w-full"
                >
                    <div className="mt-4 flex w-full flex-col justify-between lg:flex-row lg:items-start">
                        <TabLinks
                            tabs={tabs}
                            className="h-full flex-1 items-stretch gap-4 px-0 text-left"
                            orientation="horizontal"
                        />

                        {tabKey == 'employees' && (
                            <div className="mt-4 flex gap-3 md:mt-0">
                                <SearchInput
                                    className="h-9 bg-white"
                                    placeholder="Search"
                                />
                                <DataFilterModal<FacilityEmployee>
                                    filters={[
                                        {
                                            label: 'Role',
                                            key: 'role',
                                            options: [
                                                {
                                                    label: 'Employee',
                                                    value: 'Employee',
                                                },
                                                {
                                                    label: 'Director',
                                                    value: 'Director',
                                                },
                                            ],
                                        },
                                    ]}
                                />
                            </div>
                        )}
                    </div>

                    <TabsContent value="facilityDetails">
                        <div className="mx-auto mt-6 w-full rounded-xl bg-white p-5 shadow">
                            <h2 className="text=[#101828] text-lg font-semibold">
                                Facility Details
                            </h2>
                            <p className="mt-1 text-sm text-[#475467]">
                                See all the facility’s details below
                            </p>
                            <form className="mt-5">
                                {facilityDetails.map((inputs, index) => (
                                    <div
                                        className="mb-4 flex w-full flex-col gap-6 lg:flex-row"
                                        key={`inputs-${index}`}
                                    >
                                        {inputs.map((input) => (
                                            <div
                                                key={input.label}
                                                className="w-full"
                                            >
                                                <Input
                                                    id={input.id}
                                                    placeholder={
                                                        input.placeholder
                                                    }
                                                    label={input.label}
                                                    type={'text'}
                                                    name={input.registerName}
                                                    error={undefined} // errors[input.id]?.message
                                                    startIcon={input.icon}
                                                    {...({
                                                        defaultValue:
                                                            facility &&
                                                            input.registerName in
                                                                facility
                                                                ? facility[
                                                                      input.registerName as keyof Facility
                                                                  ]
                                                                : '',
                                                    } as any)}
                                                    labelClasses="mb-1 block font-medium text-sm text-gray-700"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                ))}

                                <div className="flex justify-end border-t-2">
                                    <Link href={`/moh/${mohId}/facilities`}>
                                        <Button
                                            className="mt-6 min-w-40"
                                            size={'lg'}
                                        >
                                            Back
                                        </Button>
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </TabsContent>

                    <TabsContent value="employees">
                        <div className="mt-6 rounded-xl bg-white">
                            <DataTable
                                columns={columns}
                                data={data?.data ?? []}
                                pagination={{
                                    page: (page && Number(page)) || 1,
                                    pageSize: PAGE_LIMIT,
                                    totalCount: data?.totalItems ?? 0,
                                }}
                            />
                            <div className="flex justify-end px-6 pb-6">
                                <Link href={`/moh/${mohId}/facilities`}>
                                    <Button
                                        className="mt-6 min-w-40"
                                        size={'lg'}
                                    >
                                        Back
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </>
    );
}
