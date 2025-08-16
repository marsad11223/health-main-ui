'use client';

import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { Table } from '@tanstack/react-table';
import { Fragment, useMemo, useState } from 'react';
import { BirthNotification } from './birth-notification-schemas';
import { birthNotificationColumns } from './birth-notification-columns';
import { BirthNotificationModal } from './birth-notification-modal';

type Props = {
    data: BirthNotification[];
    setTable?: (table: Table<BirthNotification>) => void;
    onRowsSelected?: (data: BirthNotification[]) => void;
    pagination?: {
        page: number;
        pageSize: number;
        /** Total number of data items. */
        totalCount: number;
    };
    loading?: boolean;
};

export function BirthNotificationTable({
    data,

    setTable,
    onRowsSelected,
    loading,
    pagination,
}: Props) {
    const [open, setOpen] = useState(false);
    const [currentItem, setCurrentItem] = useState<BirthNotification | null>(
        null,
    );

    const columns = useMemo(
        () => [
            ...birthNotificationColumns,
            {
                accessorKey: 'action',
                header() {
                    return <div className="text-right">Action</div>;
                },
                cell({ row }) {
                    return (
                        <div className="flex items-center justify-end">
                            <Button
                                size={'sm'}
                                onClick={() =>
                                    showBirthNotification(row.original)
                                }
                            >
                                View
                            </Button>
                        </div>
                    );
                },
            },
        ],
        [],
    );

    const showBirthNotification = (chp: BirthNotification) => {
        setOpen(true);
        setCurrentItem(chp);
    };

    const hideBirthNotification = () => {
        setOpen(false);
        setCurrentItem(null);
    };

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
            <BirthNotificationModal
                title="View Birth Notification Request"
                open={open}
                readOnly={true}
                onOpenChange={(_open) => hideBirthNotification()}
                data={currentItem!}
                handler={(data) => console.log(data)}
            />
        </Fragment>
    );
}
