'use client';

import { toast } from 'sonner';
import Loader from '@/components/ui/loader';
import {
    useDeleteClusterMutation,
    useGetClustersQuery,
} from '@/store/api-slices/facility-owner/settings-api';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import ClusterSettingsTable from '@/components/features/dashboard/settings/cluster-settings-table';
import ConfirmDiaLog from '@/components/common/confirm-dialog';
import { useState } from 'react';

export default function ClustersLayout() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
    const [clusterId, setClusterId] = useState('');

    const PAGE_LIMIT = 5;
    const { data, isLoading, isFetching } = useGetClustersQuery({
        page: Number(searchParams.get('page')) ?? 1,
        limit: PAGE_LIMIT,
        search: searchParams.get('search') ?? '',
    });

    const [
        deleteCluster,
        {
            isLoading: isDeleting,
            isError: isDeleteError,
            data: deleteMutationData,
        },
    ] = useDeleteClusterMutation();

    const onDeleteCluster = async () => {
        if (confirm('Are you sure you want to delete this cluster?')) {
            await deleteCluster({ id: clusterId });
            if (!isDeleteError && deleteMutationData?.success) {
                toast.success('cluster deleted successfully');
            }
            setOpenConfirmDialog(false);
        }
    };
    const getCluster = (id: string) => {
        setClusterId(id);
        setOpenConfirmDialog(true);
    };
    return (
        <>
            <section className="mt-6">
                <h2 className="mb-3 font-bold capitalize text-black">
                    All Clusters
                </h2>

                <Loader visible={isLoading || isFetching || isDeleting} />

                {!isLoading && data && data.success && data.data && (
                    <ClusterSettingsTable
                        data={data.data}
                        pagination={{
                            page: data.currentPage,
                            pageSize: PAGE_LIMIT,
                            totalCount: data.totalItems,
                        }}
                        onEdit={(data) => {
                            router.push(`${pathname}?formId=${data.id}`);
                        }}
                        onDelete={getCluster}
                    />
                )}
                <ConfirmDiaLog
                    title="Delete Cluster"
                    open={openConfirmDialog}
                    onOpenChange={setOpenConfirmDialog}
                    description="Are you sure you want to delete this Cluster?"
                    confirmButtonProps={{
                        children: <>Delete</>,
                        onClick: () => onDeleteCluster(),
                        variant: 'default' as any,
                    }}
                />
            </section>
        </>
    );
}
