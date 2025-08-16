import { ColumnDef } from '@tanstack/react-table';
import { BirthNotification } from './birth-notification-schemas';
import { Checkbox } from '@/components/ui/checkbox';
import { StatusBadge } from '@/components/common/status-badge';

export const birthNotificationColumns: ColumnDef<BirthNotification>[] = [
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
        accessorKey: 'firstName',
        header: "Child's Name",
        cell: ({ row }) =>
            `${row.original.firstName} ${row.original.middleName ?? ''} ${row.original.surname ?? ''}`,
    },

    {
        accessorKey: 'serialNumber',
        header: 'Serial Number',
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id));
        },
    },
    {
        accessorKey: 'dateOfBirth',
        header: 'Date of Birth',
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id));
        },
    },
    {
        accessorKey: 'sex',
        header: "Child's Sex",
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id));
        },
    },
    {
        accessorKey: 'placeOfBirth',
        header: 'Place Of Birth',
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id));
        },
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => {
            return <StatusBadge>{row.original.status}</StatusBadge>;
        },
        filterFn: (row, id, value) => {
            return value.includes(row.getValue(id));
        },
    },
];
