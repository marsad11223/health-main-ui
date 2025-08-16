'use client';
import { useMemo } from 'react';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/checkbox';
import { StatusBadge } from '@/components/common/status-badge';
import { EmptyState } from '@/components/common/empty-state';
import { Plus } from 'lucide-react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { SuppliersModal } from './suppliers-modal';
import { useGetSuppliersQuery } from '@/store/api-slices/facility-owner/assets/suppliers/suppliers-api';
import { Supplier, SupplierDetails } from '@/types/types';
import Loader from '@/components/ui/loader';
import Image from 'next/image';

const SUPPLIER_CATEGORIES = [
    { id: 'all', label: 'All Suppliers' },
    { id: 'imaging', label: 'Imaging' },
    { id: 'diagnostics', label: 'Diagnostics' },
    { id: 'surgical', label: 'Surgical' },
    { id: 'monitoring', label: 'Monitoring' },
    { id: 'lab', label: 'Lab' },
];

const SuppliersTable: React.FC = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    const debouncedSearch = searchParams.get('search') || '';
    const page = Number(searchParams.get('page')) || 1;
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [showAdd, setShowAdd] = useState(false);
    const [selectedSupplier, setSelectedSupplier] =
        useState<SupplierDetails | null>(null);

    useEffect(() => {
        const params = new URLSearchParams(searchParams.toString());
        if (selectedCategory !== 'all') {
            params.set('category', selectedCategory);
        } else {
            params.delete('category');
        }
        router.push(`${pathname}?${params.toString()}`);
    }, [selectedCategory, pathname, router, searchParams]);

    const {
        data: queryData,
        isLoading,
        isFetching,
    } = useGetSuppliersQuery({
        page,
        limit: 10,
        search: debouncedSearch,
        filters: {
            category:
                selectedCategory !== 'all' ? [selectedCategory] : undefined,
        },
    });

    // Handle edit action
    const handleEdit = React.useCallback(
        (id: string) => {
            const supplier = queryData?.data?.find((s) => s.id === id);
            if (supplier) {
                const supplierDetails: SupplierDetails = {
                    ...supplier,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                };
                setSelectedSupplier(supplierDetails);
                setShowAdd(true);
            }
        },
        [queryData?.data],
    );

    // Handle modal close
    const handleModalClose = (open: boolean) => {
        setShowAdd(open);
        if (!open) {
            setSelectedSupplier(null);
        }
    };

    // Columns
    const columns: ColumnDef<Supplier>[] = useMemo(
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
            { accessorKey: 'name', header: 'Supplier Name' },
            { accessorKey: 'category', header: 'Category' },
            { accessorKey: 'phoneNumber', header: 'Phone Number' },
            { accessorKey: 'emailAddress', header: 'Email Address' },
            { accessorKey: 'location', header: 'Location' },
            {
                accessorKey: 'status',
                header: 'Status',
                cell({ row }: { row: { original: { status: string } } }) {
                    return <StatusBadge>{row.original.status}</StatusBadge>;
                },
            },
            {
                id: 'action',
                header: 'Action',
                cell: ({ row }: { row: { original: { id: string } } }) => (
                    <Button
                        size={'sm'}
                        onClick={() => handleEdit(row.original.id)}
                    >
                        View
                    </Button>
                ),
            },
        ],
        [handleEdit],
    );

    return (
        <section>
            <div className="mb-6">
                <div className="inline-flex h-10 w-fit items-center justify-start rounded-md border bg-white">
                    {SUPPLIER_CATEGORIES.map((category, index) => (
                        <Button
                            key={category.id}
                            variant="ghost"
                            size="default"
                            onClick={() => setSelectedCategory(category.id)}
                            className={cn(
                                'h-10 rounded-none border-r px-4 text-sm last:border-r-0',
                                index === 0 && 'rounded-l-md',
                                index === SUPPLIER_CATEGORIES.length - 1 &&
                                    'rounded-r-md',
                                selectedCategory === category.id
                                    ? 'bg-primary text-white hover:bg-primary/90'
                                    : 'hover:bg-gray-100',
                            )}
                        >
                            {category.label}
                        </Button>
                    ))}
                </div>
            </div>

            <Loader visible={isLoading || isFetching} />

            {!isLoading && !isFetching && !queryData?.data?.length && (
                <>
                    <div className="flex flex-col items-center justify-center gap-4">
                        <EmptyState
                            title="No Suppliers Found"
                            description="Click on the Add button to add new suppliers and their details"
                            icon={
                                <Image
                                    src="/assets/svgs/file.svg"
                                    alt="File icon"
                                    width={160}
                                    height={160}
                                    className="size-40"
                                />
                            }
                        />
                        <div className="flex gap-4">
                            <Button
                                className="hidden sm:flex"
                                onClick={() => setShowAdd(true)}
                            >
                                <Plus strokeWidth={2.5} />
                                <span>Add</span>
                            </Button>
                        </div>
                    </div>
                </>
            )}

            {queryData?.data && queryData.data.length > 0 && (
                <DataTable
                    data={queryData.data}
                    columns={columns}
                    pagination={{
                        page: queryData.currentPage || 1,
                        pageSize: 10,
                        totalCount: queryData.totalItems || 0,
                    }}
                />
            )}

            <SuppliersModal
                open={showAdd}
                onOpenChange={handleModalClose}
                data={selectedSupplier || undefined}
                isEdit={!!selectedSupplier}
            />
        </section>
    );
};

export default SuppliersTable;
