import { User } from '@/assets/svgs';
import React from 'react';
import { StatusBadge } from '@/components/common/status-badge';
export default function EmployeeDetailsSideMenu({
    sideMenuData: employeeDetails,
}: any) {
    return (
        <>
            <div className="flex flex-row space-x-3 border-b border-opacity-10 pb-5">
                <User />
                <div className="flex flex-col gap-1">
                    <span className="text-left text-[16px] font-semibold leading-[20px] text-[#344054]">
                        {employeeDetails?.name}
                    </span>
                    <span className="text-left text-[14px] font-normal leading-[20px] text-[#475467]">
                        {employeeDetails?.license}
                    </span>
                </div>
            </div>
            <div className="flex flex-row space-x-3 border-b border-opacity-10 py-7">
                <div className="flex flex-col items-center justify-start space-y-2 text-left">
                    <span className="ml-0 pl-0 text-left text-[16px] font-semibold leading-[20px] text-[#344054]">
                        Status
                    </span>
                    <StatusBadge>Active</StatusBadge>
                </div>
            </div>

            <div className="mt-3 w-full space-y-4 rounded-xl bg-[#F9FAFB] p-6 shadow-custom-sm">
                <span className="text-base font-semibold leading-[20px] text-[#344054]">
                    Audit Trail log
                </span>
                <p className="text-sm font-normal leading-[20px] text-[#75467BF] opacity-50">
                    <span className="font-semibold">Created By:</span>
                    <br />
                    Mark Johson on 24th Sep 2020{' '}
                </p>
                <p className="text-sm font-normal leading-[20px] text-[#75467BF] opacity-50">
                    <span className="font-semibold">Approved By:</span>
                    <br />
                    Mark Johson on 24th Sep 2020{' '}
                </p>
                <p className="text-sm font-normal leading-[20px] text-[#75467BF] opacity-50">
                    <span className="font-semibold">Last Renewed By:</span>
                    <br />
                    Mark Johson on 24th Sep 2020
                </p>
            </div>
        </>
    );
}
