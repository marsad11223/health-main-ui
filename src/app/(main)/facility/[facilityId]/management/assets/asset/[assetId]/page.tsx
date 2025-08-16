'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { useGetAllAssetsQuery } from '@/store/api-slices/facility-owner/assets/assets-api';
import AssetsSideMenu from '@/app/(main)/facility-owner/[ownerId]/management/assets/asset/[assetId]/_components/asset-side-menu';
import AssetsOverviewSection from '@/app/(main)/facility-owner/[ownerId]/management/assets/asset/[assetId]/_components/asset-overview-form';

const FacilitySingleAssetsPage = () => {
    const params = useParams();

    const id = params.assetId as string;

    // const { data } = useGetFacilityOwnerEmployeeDetailsQuery({
    //     idNumber,
    // });
    const { data } = useGetAllAssetsQuery({
        id: id,
    });

    return (
        <div>
            <div className="container">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Asset Management</h1>
                        <p className="font-semibold text-gray-500">
                            View and manage your Assets
                        </p>
                    </div>
                </div>

                <div className="mt-8 flex flex-col space-y-5 lg:flex-row lg:space-x-5 lg:space-y-0">
                    <div className="w-full rounded-xl border bg-white p-6 shadow-custom-sm lg:w-3/12">
                        <AssetsSideMenu
                            data={data?.data}
                            isLoading={false}
                            isFacility={true}
                        />
                    </div>

                    <div className="ml-auto w-full lg:w-9/12">
                        <AssetsOverviewSection data={data?.data} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FacilitySingleAssetsPage;
