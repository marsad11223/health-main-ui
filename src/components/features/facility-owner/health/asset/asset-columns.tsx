import { ColumnDef } from '@tanstack/react-table';
import { Asset } from './asset-schemas';
import { Checkbox } from '@/components/ui/checkbox';

export const assetColumns: ColumnDef<Asset>[] = [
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
        accessorKey: 'equipmentName',
        header: 'Equipment Name',
    },

    {
        accessorKey: 'serialNumber',
        header: 'Serial Number',
    },
    {
        accessorKey: 'equipmentType',
        header: 'Equipment Type',
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id));
        },
    },
    {
        accessorKey: 'model',
        header: 'Model',
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id));
        },
    },
    {
        accessorKey: 'equipmentMake',
        header: 'Equipment Make',
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id));
        },
    },
    {
        accessorKey: 'manufacturer',
        header: 'Manufacturer',
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id));
        },
    },
    {
        accessorKey: 'utilizationRate',
        header: 'Utilization Rate',
    },
];
