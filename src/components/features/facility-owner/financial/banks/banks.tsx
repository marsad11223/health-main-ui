'use client';

import { EmptyState } from '@/components/common/empty-state';
import { Button } from '@/components/ui/button';
import { File, Plus } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import React, { useMemo, useState } from 'react';
import { useGetOwnerFinancialDetailsQuery } from '@/store/api-slices/facility-owner/financial-api';
import { BankModal } from '@/components/features/dashboard/banks/banks-modal';
import ConfirmDiaLog from '@/components/common/confirm-dialog';
import { ColumnDef } from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/checkbox';
import { DataTable } from '@/components/common/data-table';
import { getFiltersFromSearchParams } from '@/lib/utils';
import Loader from '@/components/ui/loader';

const FacilityOwnerBanks = () => {
    const PAGE_LIMIT = 10;
    const searchParams = useSearchParams();
    const page = searchParams.get('page');
    const filters = getFiltersFromSearchParams(searchParams);

    const [isDeleteBankOpen, setIsDeleteBankOpen] = useState(false);
    const [showAdd, setShowAdd] = useState(false);

    const [handleDialog, setHandleDialog] = useState({
        data: {
            id: '',
            bankName: '',
            branchName: '',
            accountName: '',
            accountNumber: '',
        } as any,
        isEdit: false,
    });

    // Fetch Health Professionals - Temporary to just remove errors
    const { data, isLoading, isFetching } = useGetOwnerFinancialDetailsQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: searchParams.get('search') || '',
        currentTab: 'Banks',
        id: '',
    });

    // Handle edit action
    const editBank = React.useCallback(
        (data: any) => {
            setHandleDialog({
                ...handleDialog,
                data,
                isEdit: true,
            });
            setShowAdd(true);
        },
        [handleDialog, setShowAdd],
    );

    // Columns
    const columns: ColumnDef<any>[] = useMemo(
        () => [
            {
                id: 'select',
                header: ({ table }: { table: any }) => (
                    <Checkbox
                        checked={
                            table.getIsAllPageRowsSelected() ||
                            (table.getIsSomePageRowsSelected() &&
                                'indeterminate')
                        }
                        onCheckedChange={(value) =>
                            table.toggleAllPageRowsSelected(!!value)
                        }
                        aria-label="Select all"
                    />
                ),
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
            {
                id: 'action',
                header: 'Action',
                cell: ({ row }: { row: { original: any } }) => (
                    <Button size={'sm'} onClick={() => editBank(row.original)}>
                        Edit
                    </Button>
                ),
            },
        ],
        [editBank],
    );

    return (
        <section>
            <h2 className="mb-3 font-bold capitalize text-black">All Banks</h2>

            <Loader visible={isLoading || isFetching} />

            {!isLoading && !isFetching && !data && (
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

            <BankModal
                title={'Add Bank'}
                open={showAdd}
                onOpenChange={setShowAdd}
                data={handleDialog.data || {}}
                isEdit={handleDialog.isEdit}
                setDelete={() => setIsDeleteBankOpen(true)}
            />

            <ConfirmDiaLog
                title="Delete"
                description="Are you sure you want to delete this Bank?"
                open={isDeleteBankOpen}
                onOpenChange={setIsDeleteBankOpen}
                confirmButtonProps={{
                    children: (
                        <>
                            <p>Delete</p>
                        </>
                    ),
                    onClick: () => setIsDeleteBankOpen(handleDialog.data.id),
                    variant: 'destructive',
                }}
            />
        </section>
    );
};

export default FacilityOwnerBanks;
