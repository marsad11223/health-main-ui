'use client';

import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    InitialTableState,
    Table as TanstackTable,
    useReactTable,
    VisibilityState,
} from '@tanstack/react-table';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { PaginationWithLinks } from './pagination-with-links';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { LoaderIcon } from 'lucide-react';

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    pagination?: {
        page: number;
        pageSize: number;
        /** Total number of data items. */
        totalCount: number;
    };
    lineClasses?: string;
    border?: boolean;
    className?: string;
    containerClassName?: string;
    initialState?: InitialTableState;
    setTable?: (table: TanstackTable<TData>) => void;
    onRowsSelected?: (data: TData[]) => void;
    loading?: boolean;
    children?: React.ReactNode;
}

export function DataTable<TData, TValue>({
    columns,
    data,
    pagination,
    initialState,
    setTable,
    lineClasses = '',
    border = true,
    containerClassName = '',
    className,
    onRowsSelected,
    loading,
    children,
}: DataTableProps<TData, TValue>) {
    const [rowSelection, setRowSelection] = useState({});
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(
        initialState?.columnVisibility ?? {},
    );

    const table = useReactTable({
        initialState,
        data,
        columns,
        state: {
            rowSelection,
            columnVisibility,
        },
        enableRowSelection: true,
        onRowSelectionChange: setRowSelection,
        getCoreRowModel: getCoreRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
    });

    useEffect(() => {
        if (setTable) {
            setTable(table);
        }
    }, [setTable, table]);

    useEffect(() => {
        if (onRowsSelected) {
            onRowsSelected(
                table.getSelectedRowModel().rows.map((x) => x.original),
            );
        }
    }, [onRowsSelected, table]);

    return (
        <div
            className={cn(
                'rounded-xl bg-background p-6 pb-2',
                border ? 'border' : '',
                containerClassName,
            )}
        >
            {/* Header */}
            {children}

            {/* Table */}
            <div
                className={cn(
                    'rounded-xl bg-background',
                    border ? 'border' : '',
                )}
            >
                <Table className={className}>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead
                                            key={header.id}
                                            className="text-xs md:text-sm"
                                        >
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                      header.column.columnDef
                                                          .header,
                                                      header.getContext(),
                                                  )}
                                        </TableHead>
                                    );
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className={`h-24 text-center`}
                                >
                                    <span className="flex size-full flex-col items-center justify-center">
                                        {loading && (
                                            <LoaderIcon className="size-5 animate-spin" />
                                        )}
                                        {/* <span>No results.</span> */}
                                    </span>
                                </TableCell>
                            </TableRow>
                        ) : table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    className={lineClasses}
                                    key={row.id}
                                    data-state={
                                        row.getIsSelected() && 'selected'
                                    }
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell
                                            key={cell.id}
                                            className="text-xs md:text-sm"
                                        >
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext(),
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className={`h-24 text-center`}
                                >
                                    <span className="flex size-full flex-col items-center justify-center">
                                        {/* {loading && (
                                            <LoaderIcon className="size-5 animate-spin" />
                                        )} */}
                                        <span>No results.</span>
                                    </span>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Pagination */}
            {pagination && (
                <div className="mt-5">
                    <PaginationWithLinks
                        page={pagination.page}
                        pageSize={pagination.pageSize}
                        totalCount={pagination.totalCount}
                    />
                </div>
            )}
        </div>
    );
}
