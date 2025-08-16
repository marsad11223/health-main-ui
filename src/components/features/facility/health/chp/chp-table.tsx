'use client';

import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { Table } from '@tanstack/react-table';
import { Fragment, useMemo } from 'react';
import { CHP } from './chp-schemas';
import { assetColumns } from './chp-columns';
import Link from 'next/link';
import { ROUTES } from '@/lib/constants/routes';

type Props = {
    data: CHP[];
    setTable?: (table: Table<CHP>) => void;
    onRowsSelected?: (data: CHP[]) => void;
    pagination?: {
        page: number;
        pageSize: number;
        /** Total number of data items. */
        totalCount: number;
    };
    loading?: boolean;
};

export function CHPManagementTable({
    data,
    setTable,
    onRowsSelected,
    loading,
    pagination,
}: Props) {
    const columns = useMemo(
        () => [
            ...assetColumns,
            {
                accessorKey: 'action',
                header() {
                    return <div className="text-right">Action</div>;
                },
                cell({ row }) {
                    return (
                        <div className="flex items-center justify-end">
                            <Button size={'sm'} asChild>
                                <Link
                                    href={`${ROUTES.facility.dashboard('1').management.health.chps}/${row.original.id}`}
                                >
                                    View
                                </Link>
                            </Button>
                        </div>
                    );
                },
            },
        ],
        [],
    );

    return (
        <Fragment>
            <DataTable
                data={data}
                columns={columns}
                setTable={setTable}
                onRowsSelected={onRowsSelected}
                initialState={{
                    columnVisibility: {
                        manufacturer: false,
                        equipmentType: false,
                    },
                }}
                loading={loading}
                pagination={pagination}
            />
        </Fragment>
    );
}
