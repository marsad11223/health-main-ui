'use client';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants/routes';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import Image from 'next/image';
import { Plus } from 'lucide-react';
import { DataTable } from '@/components/common/data-table';
import { useGetOwnerFinancialDetailsQuery } from '@/store/api-slices/facility-owner/financial-api';
import { useSearchParams } from 'next/navigation';
import { getFiltersFromSearchParams } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';
import { ColumnDef } from '@tanstack/react-table';
import Loader from '@/components/ui/loader';
import { BankModal } from '@/components/features/dashboard/banks/banks-modal';

export default function AddAccount() {
    const router = useRouter();
    const PAGE_LIMIT = 10;
    const [showAdd, setShowAdd] = useState(false);

    const searchParams = useSearchParams();
    const page = searchParams.get('page');
    const filters = getFiltersFromSearchParams(searchParams);
    const { data, isLoading, isFetching } = useGetOwnerFinancialDetailsQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: searchParams.get('search') || '',
        currentTab: 'Banks',
        id: '',
    });

    // Columns
    const columns: ColumnDef<any>[] = [
        {
            id: 'select',
            cell: ({ row }: { row: any }) => (
                <Checkbox
                    checked={row.getIsSelected()}
                    onCheckedChange={(value) => row.toggleSelected(!!value)}
                    aria-label="Select row"
                />
            ),
            enableSorting: false,
            enableHiding: false,
        },
        { accessorKey: 'bankName', header: 'Bank Name' },
        {
            accessorKey: 'branchName',
            header: 'Branch Name',
        },
        { accessorKey: 'accountName', header: 'Account Name' },
        {
            accessorKey: 'accountNumber',
            header: 'Account Number',
        },
    ];
    return (
        <>
            <div className="container pt-4 md:pt-10">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            E-contract Application
                        </h1>
                        <p className="font-medium text-gray-500 md:font-semibold">
                            Start Your E-Contract Application
                        </p>
                    </div>
                </div>
            </div>
            <div className="mx-auto mt-10 flex h-full w-full flex-col items-center justify-center">
                <div className="mx-auto flex h-full w-full flex-col items-center justify-center rounded-lg px-2 py-6 lg:px-12">
                    <div className="flex h-full w-full flex-col items-center justify-center md:px-6">
                        <Image
                            src="/icons/authority-logo.svg"
                            alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                            width={186}
                            height={55}
                            className="object-fit mt-5"
                        />
                        <p className="my-4 text-center text-lg font-semibold text-[#101828]">
                            Apply for a Contract
                        </p>

                        <p className="mb-2 text-center text-sm font-normal text-[#667085]">
                            Follow these five easy steps to acquire your
                            e-contract.
                        </p>
                        <Image
                            src="/images/contract-step-3.svg"
                            alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                            width={1024}
                            height={140}
                            className="object-fit w-full max-w-4xl"
                        />
                    </div>
                    <div className="mb-5 flex w-full max-w-4xl justify-end">
                        <Button
                            onClick={() => {
                                setShowAdd(true);
                            }}
                            variant={'default'}
                        >
                            <Plus strokeWidth={2.5} /> Add Bank
                        </Button>
                    </div>
                    <div className="mb-2 flex w-full max-w-4xl justify-start">
                        <h2 className="font-semibold">Select Bank Account</h2>
                    </div>
                    <div className="flex h-full w-full flex-col items-center justify-center overflow-x-scroll rounded-lg bg-white px-3 py-6 lg:max-w-4xl lg:px-12">
                        <Loader visible={isLoading || isFetching} />
                        {data && data?.success && data.data && (
                            <DataTable
                                data={(data?.data as any) || []}
                                columns={columns}
                                pagination={{
                                    page: data?.currentPage,
                                    pageSize: PAGE_LIMIT,
                                    totalCount: data?.totalItems,
                                }}
                            />
                        )}
                    </div>

                    <div className="mt-10 flex w-full max-w-4xl flex-col-reverse items-end justify-end gap-4 rounded-lg md:flex-row lg:gap-0">
                        <Button
                            onClick={() =>
                                router.push(
                                    ROUTES.facilityOwner.dashboard('1')
                                        .management.financial.contracting.home,
                                )
                            }
                            className="w-full lg:w-1/4"
                            variant={'outline'}
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={() =>
                                router.push(
                                    ROUTES.facilityOwner.dashboard('1')
                                        .management.financial.contracting
                                        .services,
                                )
                            }
                            className="ml-0 w-full md:ml-5 lg:w-1/4"
                            variant={'outline'}
                        >
                            Previous
                        </Button>
                        <Button
                            onClick={() =>
                                router.push(
                                    ROUTES.facilityOwner.dashboard('1')
                                        .management.financial.contracting
                                        .addContract,
                                )
                            }
                            className="ml-0 w-full bg-slate-500 md:ml-5 lg:w-1/4"
                        >
                            Proceed
                        </Button>
                    </div>
                </div>
            </div>
            <BankModal
                title={'Add Bank'}
                open={showAdd}
                onOpenChange={setShowAdd}
                setDelete={() => {}}
            />
        </>
    );
}
