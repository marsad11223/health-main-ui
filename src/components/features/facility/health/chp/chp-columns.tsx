import { ColumnDef } from '@tanstack/react-table';
import { CHP } from './chp-schemas';
import { Checkbox } from '@/components/ui/checkbox';

export const assetColumns: ColumnDef<CHP>[] = [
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
        accessorKey: 'name',
        header: 'Name',
    },

    {
        accessorKey: 'idNumber',
        header: 'ID Number',
    },
    {
        accessorKey: 'cluster',
        header: 'Cluster',
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id));
        },
    },
    {
        accessorKey: 'phoneNumber',
        header: 'Phone Number',
    },
    {
        accessorKey: 'role',
        header: 'Role',
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id));
        },
    },
];
