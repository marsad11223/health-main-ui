'use client';

import { useState } from 'react';
import { AssetCategory, AssetRequisitionType } from '@/types/types';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import Loader from '@/components/ui/loader';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import AssetCategoryTable from './_components/AssetCategoryTable';
import * as Tabs from '@radix-ui/react-tabs';
import {
    useGetAssetCategoriesQuery,
    useDeleteAssetCategoryMutation,
} from '@/store/api-slices/facility-owner/assetCategories-api';
import ConfigurationsModal from './_components/configurations-modal';
import { toast } from 'sonner';
import AssetRequisitionTypeTable from './_components/AssetRequisitionTypeTable';
import {
    useGetRequisitionTypesQuery,
    useDeleteRequisitionTypeMutation,
} from '@/store/api-slices/facility-owner/asset-requisition-type-api';

const PAGE_LIMIT = 10;

export default function FacilitiesHealthConfigurations() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const selectedTab = searchParams.get('tab') || 'asset-categories';
    const modal = searchParams.get('modal');
    const pageParam = searchParams.get('page');
    const search = searchParams.get('search');

    const filters: Record<string, string | string[]> = {};
    searchParams.forEach((value, key) => {
        if (key.startsWith('filter_')) {
            const filterKey = key.replace('filter_', '');
            filters[filterKey] = value.includes(',') ? value.split(',') : value;
        }
    });

    const currentPage = pageParam ? Number(pageParam) : 1;

    const {
        data: assetData,
        isLoading: isLoadingAsset,
        isFetching: isFetchingAsset,
    } = useGetAssetCategoriesQuery(
        {
            page: currentPage,
            limit: PAGE_LIMIT,
            filters,
            search: search ?? undefined,
        },
        {
            skip: searchParams.get('modal') === 'asset-category',
        },
    );

    const {
        data: requisitionData,
        isLoading: isLoadingRequisition,
        isFetching: isFetchingRequisition,
    } = useGetRequisitionTypesQuery(
        {
            page: currentPage,
            limit: PAGE_LIMIT,
            filters,
            search: search ?? undefined,
        },
        {
            skip: searchParams.get('modal') === 'asset-category',
        },
    );

    const [deleteAssetCategory, { isLoading: isDeletingAsset }] =
        useDeleteAssetCategoryMutation();

    const [deleteRequisitionType, { isLoading: isDeletingRequisition }] =
        useDeleteRequisitionTypeMutation();

    const [modalOpen, setModalOpen] = useState<boolean>(!!modal);
    const [modalMode, setModalMode] = useState<'add' | 'edit' | 'view'>('add');

    const handleOpenModal = (mode: 'add' | 'edit' | 'view', id?: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('modal', 'asset-category');
        if (id) params.set('id', id);
        else params.delete('id');
        router.replace(`${pathname}?${params.toString()}`);
        setModalMode(mode);
        setModalOpen(true);
    };

    const onDeleteAssetCategory = async (id: string) => {
        try {
            await deleteAssetCategory({ id }).unwrap();
            toast.success('Asset category deleted successfully!');
        } catch (err) {
            console.error('Deletion failed:', err);
            toast.error('Failed to delete asset category.');
        }
    };

    const onDeleteRequisitionType = async (id: string) => {
        try {
            await deleteRequisitionType({ id }).unwrap();
            toast.success('Requisition type deleted successfully!');
        } catch (err) {
            console.error('Deletion failed:', err);
            toast.error('Failed to delete requisition type.');
        }
    };

    const handleTabChange = (value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('tab', value);
        router.push(`${pathname}?${params.toString()}`);
    };

    return (
        <Tabs.Root
            value={selectedTab}
            onValueChange={handleTabChange}
            defaultValue="asset-categories"
            className="w-full"
        >
            <h2 className="mb-4 ml-3 font-bold capitalize text-black">
                Configurations Overview
            </h2>

            <Tabs.List className="mb-6 inline-flex overflow-hidden rounded-[10px] border border-[#D4D4D4]">
                <Tabs.Trigger
                    value="asset-categories"
                    className="bg-white px-4 py-2 text-sm font-semibold text-[#1E1E1E] data-[state=active]:bg-[#3D6AF2] data-[state=active]:text-white"
                >
                    Asset Categories
                </Tabs.Trigger>
                <Tabs.Trigger
                    value="requisition-types"
                    className="bg-white px-4 py-2 text-sm font-semibold text-[#1E1E1E] data-[state=active]:bg-[#3D6AF2] data-[state=active]:text-white"
                >
                    Requisition Type
                </Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="requisition-types">
                <section>
                    <Loader
                        visible={
                            isLoadingRequisition ||
                            isFetchingRequisition ||
                            isDeletingRequisition
                        }
                    />

                    {!isLoadingRequisition &&
                        !isFetchingRequisition &&
                        (!requisitionData ||
                            requisitionData.data?.length === 0) && (
                            <EmptyState
                                title="No Requisition Type Found"
                                description="Click on “+ Add ” to input new requisition types and their details"
                                icon={<File className="size-40" />}
                                button={
                                    <Button
                                        onClick={() => handleOpenModal('add')}
                                    >
                                        <Plus strokeWidth={2.5} />
                                        <span>Add</span>
                                    </Button>
                                }
                            />
                        )}

                    {requisitionData &&
                        requisitionData.success &&
                        requisitionData.data &&
                        requisitionData.data.length > 0 && (
                            <AssetRequisitionTypeTable
                                data={
                                    requisitionData.data as AssetRequisitionType[]
                                }
                                onEdit={(id) => handleOpenModal('edit', id)}
                                onDelete={onDeleteRequisitionType}
                                pagination={{
                                    page: requisitionData.currentPage,
                                    pageSize: PAGE_LIMIT,
                                    totalCount: requisitionData.totalItems,
                                }}
                            />
                        )}
                </section>
            </Tabs.Content>

            <Tabs.Content value="asset-categories">
                <section>
                    <Loader
                        visible={
                            isLoadingAsset || isFetchingAsset || isDeletingAsset
                        }
                    />

                    {!isLoadingAsset &&
                        !isFetchingAsset &&
                        (!assetData || assetData.data?.length === 0) && (
                            <EmptyState
                                title="No Asset Category Found"
                                description="Click on “+ Add ” to input new asset categories and their details"
                                icon={<File className="size-40" />}
                                button={
                                    <Button
                                        onClick={() => handleOpenModal('add')}
                                    >
                                        <Plus strokeWidth={2.5} />
                                        <span>Add</span>
                                    </Button>
                                }
                            />
                        )}

                    {assetData &&
                        assetData.success &&
                        assetData.data &&
                        assetData.data.length > 0 && (
                            <AssetCategoryTable
                                data={assetData.data as AssetCategory[]}
                                onView={(id) => handleOpenModal('view', id)}
                                onDelete={onDeleteAssetCategory}
                                pagination={{
                                    page: assetData.currentPage,
                                    pageSize: PAGE_LIMIT,
                                    totalCount: assetData.totalItems,
                                }}
                            />
                        )}
                </section>
            </Tabs.Content>

            <ConfigurationsModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                isLoading={isLoadingAsset || isLoadingRequisition}
                mode={modalMode}
            />
        </Tabs.Root>
    );
}
