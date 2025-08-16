import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react';

export interface FacilityAssetTypes {
    id: string;
    assetName: string;
    serialNumber: string;
    category: string;
    supplier: string;
    department: string;
}

const FacilityOwnerAssetsTable = ({
    data,
}: {
    data: FacilityAssetTypes[] | undefined;
}) => {
    const assetsCols = [
        {
            accessorKey: 'serialNumber',
            header: ' Serial Number',
        },
        {
            accessorKey: 'assetName',
            header: 'Asset Name',
        },
        {
            accessorKey: 'category',
            header: 'Category',
        },
        {
            accessorKey: 'supplier',
            header: 'Supplier',
        },
        {
            accessorKey: 'department',
            header: 'Department',
        },

        {
            accessorKey: 'action',
            header: 'Action',
            cell({ row }: { row: { original: FacilityAssetTypes } }) {
                return (
                    <div className="flex items-center justify-start gap-2">
                        <Link href={`assets/asset/${row.original.id}`}>
                            <Button size={'sm'}>View</Button>
                        </Link>
                    </div>
                );
            },
        },
    ];

    return <DataTable columns={assetsCols} data={data || []} />;
};

export default FacilityOwnerAssetsTable;
