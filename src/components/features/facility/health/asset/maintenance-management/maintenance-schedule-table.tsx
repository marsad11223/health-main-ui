import React from 'react';
import { DataTable } from '@/components/common/data-table';
import { ColumnDef } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2 } from 'lucide-react';
import CustomTooltip from '@/components/common/custom-tooltip';
import { MaintenanceSchedule } from '@/types/types';

type Props = {
    data: MaintenanceSchedule[];
    onEdit: (scheduleId: string) => void;
    onDelete: (scheduleId: string) => void;
    pagination?: {
        page: number;
        pageSize: number;
        totalCount: number;
    };
};

const MaintenanceScheduleTable = ({
    data,
    onEdit,
    onDelete,
    pagination,
}: Props) => {
    const columns: ColumnDef<MaintenanceSchedule>[] = [
        {
            accessorKey: 'scheduleId',
            header: 'Schedule ID',
        },
        {
            accessorKey: 'assetName',
            header: 'Asset Name',
        },
        {
            accessorKey: 'maintenanceType',
            header: 'Maintenance Type',
        },
        {
            accessorKey: 'frequency',
            header: 'Frequency',
        },
        {
            accessorKey: 'notificationReminder',
            header: 'Notification Reminder',
        },
        {
            id: 'actions',
            header: 'Actions',
            cell: ({ row }) => {
                return (
                    <div className="flex items-center gap-2">
                        <CustomTooltip text="Edit">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => onEdit(row.original?.scheduleId)}
                            >
                                <Pencil className="h-4 w-4" />
                            </Button>
                        </CustomTooltip>
                        <CustomTooltip text="Delete">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                    onDelete(row.original.scheduleId)
                                }
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </CustomTooltip>
                    </div>
                );
            },
        },
    ];

    return <DataTable data={data} columns={columns} pagination={pagination} />;
};

export default MaintenanceScheduleTable;
