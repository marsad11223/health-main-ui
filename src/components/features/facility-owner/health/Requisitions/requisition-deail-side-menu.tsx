import { User, Exclamation } from '@/assets/svgs';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

import React from 'react';

export default function RequistionDetailsSideMenu({
    sideMenuData: requisition,
}: any) {
    const [selectedStatus, setSelectedAccount] =
        React.useState<string>('Active');
    const [selectedNotification, setSelectedNotification] =
        React.useState<string>('Send Email');
    const handleSelect = (account: string) => {
        setSelectedAccount(account);
    };
    const handleSelectNotification = (account: string) => {
        setSelectedNotification(account);
    };

    return (
        <>
            <div className="flex flex-row space-x-3 border-b border-opacity-10 pb-5">
                <User />
                <div className="flex flex-col gap-1">
                    <span className="text-left text-[16px] font-semibold leading-[20px] text-[#344054]">
                        John Doe
                    </span>
                    <span className="text-left text-[14px] font-normal leading-[20px] text-[#475467]">
                        {requisition?.requisitionNumber}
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
                </div>
            </div>
            <div className="flex w-full flex-col py-7">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            className="w-full border border-[#17B26A]"
                            variant={'outline'}
                        >
                            <div className="flex w-full flex-row items-center justify-between">
                                <span className="text-[#667085]">
                                    {selectedStatus}
                                </span>
                                <ChevronDown strokeWidth={2} />
                            </div>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-64">
                        <DropdownMenuItem
                            className="focus:bg-inherit focus:text-black"
                            onClick={() => handleSelect('Active')}
                        >
                            <div className="w-full">Active</div>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className="focus:bg-inherit focus:text-black"
                            onClick={() => handleSelect('Not Active')}
                        >
                            <div className="w-full">Not Active</div>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                <div className="mt-2 flex w-full flex-row items-center justify-start">
                    <Exclamation />
                    <span className="font-inter text-[#475467 ml-1 text-left text-[14px] font-normal leading-[20px] opacity-50">
                        Deactivating will terminate validity
                    </span>
                </div>
            </div>
            <div className="flex w-full flex-col pb-7">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant={'outline'} className="w-full">
                            <div className="flex w-full flex-row items-center justify-between">
                                <span className="text-[#667085]">
                                    {selectedNotification}
                                </span>
                                <ChevronDown strokeWidth={2} />
                            </div>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-64">
                        <DropdownMenuItem
                            className="focus:bg-inherit focus:text-black"
                            onClick={() =>
                                handleSelectNotification('Send Email')
                            }
                        >
                            <div className="w-full">Send Email</div>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className="focus:bg-inherit focus:text-black"
                            onClick={() =>
                                handleSelectNotification('Renewal Reminder')
                            }
                        >
                            <div className="w-full">Renewal Reminder</div>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className="focus:bg-inherit focus:text-black"
                            onClick={() =>
                                handleSelectNotification('Manage Notifications')
                            }
                        >
                            <div className="w-full">Manage Notifications</div>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </>
    );
}
