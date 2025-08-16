'use client';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';
import { Suspense, useState } from 'react';
import { EmptyState } from '@/components/common/empty-state';
import { useRouter, useSearchParams } from 'next/navigation';
import { ColumnDef } from '@tanstack/react-table';
import type { MohRegulators } from '@/types/types';
import { Checkbox } from '@/components/ui/checkbox';
import {
    useDeleteMohRegulatorMutation,
    useGetMohRegulatorDetailsQuery,
} from '@/store/api-slices/moh/regulators-api';
import { DataTable } from '@/components/common/data-table';
import { SearchInput } from '@/components/common/search-input';
import CustomTooltip from '@/components/common/custom-tooltip';
import ConfirmDiaLog from '@/components/common/confirm-dialog';
import { toast } from 'sonner';
import { ROUTES } from '@/lib/constants/routes';
import { File } from '@/assets/svgs';

const MohRegulators = () => {
    const router = useRouter();
    const PAGE_LIMIT = 3;
    const searchParams = useSearchParams();

    const [isDeleteDiaLog, setIsDeleteDiaLog] = useState(false);
    const [selectedId, setSelectedId] = useState('');

    const { data, isLoading, isFetching } = useGetMohRegulatorDetailsQuery<any>(
        {
            id: '',
            limit: PAGE_LIMIT,
            search: searchParams.get('search') || '',
            page: Number(searchParams.get('page')) ?? 1,
        },
    );

    const [deleteRegulator] = useDeleteMohRegulatorMutation();

    const onDelete = (id: string) => {
        setIsDeleteDiaLog(true);
        setSelectedId(id);
    };

    const handleDelete = async () => {
        setIsDeleteDiaLog(false);
        const response = await deleteRegulator({ id: selectedId });
        if (response.data?.success) {
            toast.success(response.data.message);
        }
    };

    const columns: ColumnDef<MohRegulators>[] = [
        {
            id: 'select',
            header: ({ table }: { table: any }) => (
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
        {
            accessorKey: 'regulatoryBodyName',
            header: 'Regulatory Body Name',
        },
        {
            accessorKey: 'registrationNumber',
            header: 'Registration Number',
        },
        {
            accessorKey: 'adminName',
            header: 'Admin Name',
        },
        {
            accessorKey: 'action',
            header() {
                return <div className="text-right">Action</div>;
            },
            cell({ row }) {
                return (
                    <div className="flex items-center justify-end gap-8">
                        <div className="flex items-center justify-end gap-1">
                            <CustomTooltip text="Delete">
                                <Button
                                    size={'icon'}
                                    variant={'ghost'}
                                    onClick={() => onDelete(row.original.id)}
                                >
                                    <Trash2 className="size-5" />
                                </Button>
                            </CustomTooltip>
                        </div>
                        <Button
                            size={'sm'}
                            onClick={() =>
                                router.push(
                                    ROUTES.moh.regulators(row.original.id)
                                        .regulators,
                                )
                            }
                        >
                            View
                        </Button>
                    </div>
                );
            },
        },
    ];

    return (
        <Suspense fallback={<div>Loading...</div>}>
            <div>
                <div className="container mt-4 md:mt-10">
                    <div className="flex items-start justify-between">
                        <div>
                            <h1 className="text-2xl font-bold">Regulators</h1>
                            <p className="font-semibold text-gray-500">
                                List view of Regulatory Bodies
                            </p>
                        </div>

                        <Button
                            className="hidden lg:flex"
                            onClick={() =>
                                router.push(ROUTES.moh.regulators('1').profile)
                            }
                        >
                            <Plus strokeWidth={2.5} />
                            <span>Regulatory Body</span>
                        </Button>
                    </div>

                    <div className="mt-4 grid gap-2 lg:hidden">
                        <Button
                            size={'sm'}
                            className="w-full"
                            onClick={() =>
                                router.push(ROUTES.moh.regulators('1').profile)
                            }
                        >
                            <Plus strokeWidth={2.5} />
                            <span>Regulatory Body </span>
                        </Button>
                        <SearchInput className="h-9 w-full bg-white" />
                    </div>

                    <div className="flex items-start justify-end">
                        {/* Tabs */}
                        <div className="hidden items-center justify-start gap-2 lg:flex">
                            <SearchInput className="h-9 bg-white xl:min-w-96" />
                        </div>
                    </div>

                    <section className="mt-6">
                        {data?.data?.length > 0 ? (
                            <DataTable
                                columns={columns}
                                data={data?.data || []}
                                pagination={{
                                    page: data?.currentPage || 1,
                                    pageSize: PAGE_LIMIT,
                                    totalCount: data?.totalItems || 0,
                                }}
                                loading={isLoading || isFetching}
                            />
                        ) : (
                            <EmptyState
                                icon={<File className="size-40" />}
                                title="No Records found"
                                description="Click on “+ Regulatory Body” to input new records"
                                button={
                                    <Button
                                        onClick={() =>
                                            router.push(
                                                ROUTES.moh.regulators('1')
                                                    .profile, // TODO -> move to route file
                                            )
                                        }
                                    >
                                        <Plus strokeWidth={2.5} />
                                        <span>Regulatory Body</span>
                                    </Button>
                                }
                                className="flex flex-col items-center"
                            />
                        )}
                    </section>
                </div>

                <ConfirmDiaLog
                    title="Delete Regulators"
                    description="Are you sure you want to delete this item?"
                    open={isDeleteDiaLog}
                    onOpenChange={setIsDeleteDiaLog}
                    confirmButtonProps={{
                        onClick: handleDelete,
                        children: <>Delete</>,
                        variant: 'destructive',
                    }}
                />
            </div>
        </Suspense>
    );
};

export default MohRegulators;
