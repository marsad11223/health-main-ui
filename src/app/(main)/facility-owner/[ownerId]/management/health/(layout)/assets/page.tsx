'use client';

import { Plus } from 'lucide-react';

import { useSearchParams } from 'next/navigation';
import { Asset } from '@/components/features/facility/health/asset/asset-schemas';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import Loader from '@/components/ui/loader';
import {
    useCreateAssetMutation,
    useUpdateAssetMutation,
    useGetAssetsQuery,
    useDeleteAssetMutation,
} from '@/store/api-slices/facility-owner/health/assets-api';
import { ViewAssetModal } from '@/components/features/facility-owner/health/asset/view-asset-modal';
import AssetManagementTable from '@/components/features/facility-owner/health/asset/assets-table';
import React from 'react';

const PAGE_LIMIT = 10;
export default function FacilitiesHealthAssetManagement() {
    const searchParams = useSearchParams();

    const page = searchParams.get('page');
    const search = searchParams.get('search');
    const filters: Record<string, string | string[]> = {};
    searchParams.forEach((value, key) => {
        if (key.startsWith('filter_')) {
            const filterKey = key.replace('filter_', ''); // Remove prefix
            filters[filterKey] = value.includes(',') ? value.split(',') : value; // Handle multiple values
        }
    });
    const [showAdd, setShowAdd] = React.useState(false);

    const [updateAsset] = useUpdateAssetMutation();
    const [createAsset] = useCreateAssetMutation();
    const [deleteAsset] = useDeleteAssetMutation();

    const { data, isLoading, isFetching } = useGetAssetsQuery({
        page: page ? Number(page as string) : undefined,
        limit: PAGE_LIMIT,
        filters,
        search: search ?? undefined,
    });

    const updateItem = async (asset: Asset) => {
        if (asset.id) {
            try {
                const res = await deleteAsset(asset.id).unwrap();
                if (res.success) {
                    toast.success(res.message ?? 'Asset deleted successfully');
                    setShowAdd(false);

                    return;
                } else {
                    toast.error(res.message ?? 'Failed to update asset');
                }
            } catch (_error: any) {
                toast.error('Failed to delete asset');
                return;
            }
        }

        try {
            const res = await updateAsset(asset).unwrap();
            if (res.success) {
                toast.success(res.message ?? 'Asset updated successfully');
                setShowAdd(false);
            } else {
                toast.error(res.message ?? 'Failed to update asset');
            }
        } catch (_error: any) {}
    };
    const addItem = async (asset: Asset) => {
        try {
            const res = await createAsset(asset).unwrap();
            if (res.success) {
                toast.success(res.message ?? 'Asset created successfully');
                setShowAdd(false);
            } else {
                toast.error(res.message ?? 'Failed to create asset');
            }
        } catch (_error: any) {}
    };
    return (
        <section>
            <Loader visible={isLoading || isFetching} />

            {!isLoading &&
                !isFetching &&
                (!data || (data && data.data?.length === 0)) && (
                    <EmptyState
                        title="No Assets"
                        description="Click on '+Add' to create an asset"
                        icon={<File className="size-40" />}
                        button={
                            <Button
                                onClick={() => {
                                    console.log('clicked');
                                    setShowAdd(true);
                                }}
                            >
                                <Plus strokeWidth={2.5} />
                                <span>Add</span>
                            </Button>
                        }
                    />
                )}

            {data && data.success && data.data && data.data.length > 0 && (
                <AssetManagementTable
                    data={data?.data ?? []}
                    editHandler={(data) => updateItem(data as Asset)}
                    pagination={{
                        page: page ? Number(page) : 1,
                        pageSize: PAGE_LIMIT,
                        totalCount: data?.totalItems ?? 0,
                    }}
                />
            )}

            <ViewAssetModal
                open={showAdd}
                onOpenChange={(open) => setShowAdd(open)}
                handler={(data) => addItem(data as any)}
            />
        </section>
    );
}
