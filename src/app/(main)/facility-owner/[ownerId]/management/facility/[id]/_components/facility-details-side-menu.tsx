'use client';

import { User } from '@/assets/svgs';
import { useParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import React from 'react';
import { useGetFacilityOwnersClaimDetailsQuery } from '@/store/api-slices/facility-owner/health/claims-api';
export default function FacilityDetailsSideMenu() {
    const params = useParams();
    const idNumber = params.idNumber;
    const { data, isLoading, isFetching } =
        useGetFacilityOwnersClaimDetailsQuery({
            idNumber: String(idNumber),
        });
    const claimDetails: any = data?.data;

    return (
        <>
            <Loader variant={'ripple'} visible={isLoading || isFetching} />
            <div className="flex flex-row space-x-3 border-b border-opacity-10 pb-5">
                <User />
                <div className="flex flex-col gap-1">
                    <span className="text-left text-[16px] font-semibold leading-[20px] text-[#344054]">
                        {claimDetails?.name}
                    </span>
                    <span className="text-left text-[14px] font-normal leading-[20px] text-[#475467]">
                        {claimDetails?.providerLicense}
                    </span>
                </div>
            </div>
            <div className="flex flex-row space-x-3 border-b border-opacity-10 py-7">
                <div className="flex flex-col items-center justify-start space-y-2 text-left">
                    <span className="ml-0 pl-0 text-left text-[16px] font-semibold leading-[20px] text-[#344054]">
                        Status
                    </span>
                    <div className="ml-3 w-auto rounded-[16px] border border-[#ABEFC6] bg-[#ECFDF3] px-2 py-0.5 text-center">
                        <div className="flex flex-row items-center space-x-2">
                            <div className="h-[6px] w-[6px] rounded-full bg-[#17B26A]" />
                            <span className="text-[12px] text-[#067647]">
                                Active
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col space-x-3 space-y-8 py-7">
                <div className="ml-3 flex flex-col items-start justify-start space-y-4 text-left">
                    <span className="ml-0 pl-0 text-left text-[16px] font-semibold leading-[20px] text-[#344054]">
                        Scheme Category
                    </span>
                    <ul className="list-disc space-y-2">
                        <li className="font-inter text-left text-[14px] font-normal leading-[20px] text-[#475467]">
                            <b>Code</b>: CAT-SHA-001
                        </li>
                        <li className="font-inter text-left text-[14px] font-normal leading-[20px] text-[#475467]">
                            <b>Name</b>: SOCIAL HEALTH AUTHORITY
                        </li>
                    </ul>
                </div>
                <div className="ml-3 flex flex-col items-start justify-start space-y-4 text-left">
                    <span className="ml-0 pl-0 text-left text-[16px] font-semibold leading-[20px] text-[#344054]">
                        Beneficiary
                    </span>
                    <ul className="list-disc space-y-2">
                        <li className="font-inter text-left text-[14px] font-normal leading-[20px] text-[#475467]">
                            <b>Reference</b>: CAT-SHA-001
                        </li>
                        <li className="font-inter text-left text-[14px] font-normal leading-[20px] text-[#475467]">
                            <b>Name</b>: Patient/CR6542931160501-6
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
}
