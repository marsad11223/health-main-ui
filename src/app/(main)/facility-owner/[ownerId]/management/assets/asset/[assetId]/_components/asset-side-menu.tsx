'use client';

import ConfirmDiaLog from '@/components/common/confirm-dialog';
import { StatusBadge } from '@/components/common/status-badge';
import { Button } from '@/components/ui/button';
import Loader from '@/components/ui/loader';
import { useDeleteSingleAssetMutation } from '@/store/api-slices/facility-owner/assets/assets-api';
import { Trash, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const AssetsSideMenu = ({
    data,
    isLoading = false,
    isFacility = false,
}: {
    data: any;
    isLoading?: boolean;
    isFacility?: boolean;
}) => {
    const router = useRouter();
    const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);

    const [deleteSingleAsset, { isLoading: deleteLoading }] =
        useDeleteSingleAssetMutation();

    const handleAssetDelete = async () => {
        if (data?.id) {
            const res = await deleteSingleAsset(data.id);
            console.log('Delete Asset Response:', res);

            if ('error' in res) {
                toast.error('Failed to delete asset');
            }
            if ('data' in res) {
                toast.success('Asset deleted successfully');
                setIsDeleteModalOpen(false);
                router.back();
            }
        }
    };

    return (
        <>
            <Loader variant={'ripple'} visible={isLoading} />
            {data?.status === 'Assigned' && (
                <div className="flex flex-row space-x-3 border-b border-opacity-10 pb-5">
                    <User />
                    <div className="flex flex-col gap-1">
                        <span className="text-left text-[16px] font-semibold leading-[20px] text-[#344054]">
                            Makueni Health Centre
                        </span>
                        <span className="text-left text-[14px] font-normal leading-[20px] text-[#475467]">
                            FB03/001
                        </span>
                    </div>
                </div>
            )}

            {!isFacility && (
                <div className="flex flex-row space-x-3 border-b border-opacity-10 py-7">
                    <div className="flex flex-col items-start justify-start space-y-2 text-left">
                        <span className="ml-0 pl-0 text-left text-[16px] font-semibold leading-[20px] text-[#344054]">
                            Status
                        </span>
                        <StatusBadge>{data?.status || 'Unknown'}</StatusBadge>
                    </div>
                </div>
            )}

            <div className="mt-8 w-full space-y-4 rounded-xl bg-[#F9FAFB] p-6 shadow-custom-sm">
                <span className="text-[16px] font-semibold leading-[20px] text-[#344054]">
                    Audit Trail log
                </span>
                <p className="text-[13px] font-normal leading-[20px] text-[##75467BF] opacity-50">
                    <span className="font-semibold">Created By:</span>
                    <br />
                    Mark Johson on 24th Sep 2020{' '}
                </p>
            </div>

            <Button
                className="mt-6 flex w-full items-center justify-center gap-2 border border-red-600 bg-white text-red-600 hover:bg-gray-100 hover:text-red-600"
                variant={'outline'}
                disabled={deleteLoading}
                onClick={() => setIsDeleteModalOpen(true)}
            >
                Delete Assets
                <Trash />
            </Button>

            <ConfirmDiaLog
                title="Delete"
                description="Are you sure you want to delete this Asset?"
                open={isDeleteModalOpen}
                onOpenChange={setIsDeleteModalOpen}
                confirmButtonProps={{
                    children: (
                        <>
                            <p>Delete</p>
                        </>
                    ),
                    onClick: () => {
                        handleAssetDelete();
                    },
                    variant: 'destructive',
                }}
            />
        </>
    );
};

export default AssetsSideMenu;
