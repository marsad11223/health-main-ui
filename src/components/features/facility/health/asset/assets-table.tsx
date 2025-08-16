'use client';

import CustomTooltip from '@/components/common/custom-tooltip';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { Table } from '@tanstack/react-table';
import { Fragment, useMemo, useState } from 'react';
import { ViewAssetModal } from './view-asset-modal';
import { Asset } from './asset-schemas';
import { SubmitHandler } from 'react-hook-form';
import { assetColumns } from './asset-columns';
import { StatusBadge } from '@/components/common/status-badge';
import { useDeleteAssetMutation } from '@/store/api-slices/facility/health/assets-api';
import { toast } from 'sonner';
import ConfirmDiaLog from '@/components/common/confirm-dialog';

type Props = {
    data: Asset[];
    editHandler: SubmitHandler<Partial<Asset>>;
    setTable?: (table: Table<Asset>) => void;
    onRowsSelected?: (data: Asset[]) => void;
    pagination?: {
        page: number;
        pageSize: number;
        /** Total number of data items. */
        totalCount: number;
    };
};

export default function AssetManagementTable({
    data,
    editHandler,
    setTable,
    onRowsSelected,

    pagination,
}: Props) {
    const [showModal, setShowModal] = useState(false);
    const [currentItem, setCurrentItem] = useState<Asset | null>(null);
    const [openDialog, setOpenDialog] = useState(false);

    const [deleteAsset] = useDeleteAssetMutation();

    const columns = useMemo(
        () => [
            ...assetColumns,
            {
                accessorKey: 'status',
                header: 'Status',
                cell() {
                    return <StatusBadge>Approved</StatusBadge>;
                },
            },
            {
                accessorKey: 'action',
                header() {
                    return <div className="text-right">Action</div>;
                },
                cell({ row }) {
                    return (
                        <div className="flex items-center justify-end">
                            <CustomTooltip text="View Asset">
                                <Button
                                    size={'sm'}
                                    onClick={() => viewAsset(row.original)}
                                >
                                    View
                                </Button>
                            </CustomTooltip>
                        </div>
                    );
                },
            },
        ],
        [],
    );

    const viewAsset = (asset: Asset) => {
        setShowModal(true);
        setCurrentItem(asset);
    };

    const hideModal = () => {
        setShowModal(false);
        setCurrentItem(null);
    };

    const handleDeleteAssets = async (asset: Asset) => {
        const res = await deleteAsset(asset).unwrap();

        if (res.success) {
            toast.success(res.message ?? 'Asset deleted successfully');
            setOpenDialog(false);
            hideModal();
        } else {
            toast.error(res.message ?? 'Failed to delete asset');
        }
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
                pagination={pagination}
            />
            <ViewAssetModal
                title=""
                open={showModal}
                onOpenChange={(open) => {
                    if (!open) hideModal();
                }}
                asset={currentItem!}
                handler={(data) => {
                    editHandler({ ...data, id: currentItem?.id });
                    hideModal();
                }}
                deleteAssets={() => setOpenDialog(true)}
            />

            <ConfirmDiaLog
                title={'Delete Assets'}
                description={'Are you sure you want to delete this Asset?'}
                open={openDialog}
                onOpenChange={setOpenDialog}
                confirmButtonProps={{
                    children: (
                        <>
                            <p>Delete</p>
                        </>
                    ),
                    onClick: () =>
                        handleDeleteAssets &&
                        handleDeleteAssets(currentItem?.id),
                    variant: 'destructive',
                }}
            />
        </Fragment>
    );
}
