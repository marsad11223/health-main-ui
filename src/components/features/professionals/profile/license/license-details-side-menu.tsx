'use client';

import { User } from '@/assets/svgs';
import { Button } from '@/components/ui/button';

import React from 'react';

export default function LicenseDetailsSideMenu({ data }: any) {
    // TODO: Fix type

    const employeeDetails: any = data?.data;

    return (
        <>
            <div className="flex flex-row space-x-3 border-b border-opacity-10 pb-5">
                <User />
                <div className="flex flex-col gap-1">
                    <span className="text-left text-[16px] font-semibold leading-[20px] text-[#344054]">
                        {employeeDetails?.facilityName}
                    </span>
                    <span className="text-left text-[14px] font-normal leading-[20px] text-[#475467]">
                        {employeeDetails?.licenseNumber}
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
            <div className="flex flex-row space-x-3 py-7">
                <div className="ml-3 flex flex-col items-start justify-start space-y-2 text-left">
                    <span className="ml-0 pl-0 text-left text-[16px] font-semibold leading-[20px] text-[#344054]">
                        Actions
                    </span>
                    <span className="font-inter text-left text-[14px] font-normal leading-[20px] text-[#475467]">
                        This account is Active. Revoking <br /> will lead to
                        termination of this
                        <br /> user&lsquo;s license
                    </span>

                    <Button
                        variant={'outline'}
                        className="border border-blue-500 text-blue-600"
                    >
                        Update Document
                    </Button>
                </div>
            </div>
        </>
    );
}
