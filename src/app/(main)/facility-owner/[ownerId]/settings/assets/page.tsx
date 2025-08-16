'use client';

import AssetsSettingsTable from '@/components/features/dashboard/settings/assets-settings-table';
import Loader from '@/components/ui/loader';
import {
    useDeleteAssetMutation,
    useGetAssetsQuery,
} from '@/store/api-slices/facility-owner/settings-api';
import { toast } from 'sonner';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';

export default function ClustersLayout() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const PAGE_LIMIT = 5;
    const { data, isLoading, isFetching } = useGetAssetsQuery({
        page: Number(searchParams.get('page')) ?? 1,
        limit: PAGE_LIMIT,
        search: searchParams.get('search') ?? '',
    });

    const [
        deleteAsset,
        {
            isLoading: isDeleting,
            isError: isDeleteError,
            data: deleteMutationData,
        },
    ] = useDeleteAssetMutation();

    const onDeleteAsset = async (id: string) => {
        if (confirm('Are you sure you want to delete this asset setting?')) {
            await deleteAsset({ id });
            if (!isDeleteError && deleteMutationData?.success) {
                toast.success(' asset setting deleted successfully');
            }
        }
    };

    return (
        <>
            <section className="mt-6">
                <Loader visible={isLoading || isFetching || isDeleting} />
                {!isLoading && data && data.success && data.data && (
                    <AssetsSettingsTable
                        data={data.data}
                        pagination={{
                            page: data.currentPage,
                            pageSize: PAGE_LIMIT,
                            totalCount: data.totalItems,
                        }}
                        onEdit={(data) => {
                            router.push(`${pathname}?formId=${data.id}`);
                        }}
                        onDelete={onDeleteAsset}
                    />
                )}
            </section>
        </>
    );
}
