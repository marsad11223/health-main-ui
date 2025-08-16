'use client';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/common/status-badge';

export default function ClustersLayout() {
    return (
        <>
            <section className="mt-10 rounded-lg bg-white p-6">
                <p className="text-sm text-[#8C8C8C]">
                    These settings help keep your account secure.
                </p>
                <div>
                    <div className="mb-2 mt-5 flex w-full flex-row justify-between md:w-1/2">
                        <span className="text-sm font-semibold text-[#344054]">
                            Save my Activity Logs
                        </span>
                        <Switch checked={true} onCheckedChange={() => {}} />
                    </div>
                    <p className="text-sm text-[#344054]">
                        Save all your activity logs, including any detected
                        unusual activity.
                    </p>
                </div>
                <div>
                    <div className="mb-2 mt-5 flex w-full flex-col justify-between gap-y-4 md:flex-row md:gap-y-0 lg:w-2/3">
                        <span className="text-sm font-semibold text-[#344054]">
                            Save my Activity Logs
                        </span>
                        <div className="flex w-full justify-between md:w-1/2">
                            <span className="text-sm font-normal text-[#4264D0]">
                                Last changed: Oct 2, 2019
                            </span>
                            <Button className="h-10 px-10">Change</Button>
                        </div>
                    </div>
                    <p className="text-sm text-[#344054]">
                        Set a unique password to protect your account.
                    </p>
                </div>
                <div>
                    <div className="mb-2 mt-5 flex w-full flex-col justify-between gap-y-4 md:flex-row md:gap-y-0 lg:w-2/3">
                        <span className="text-sm font-semibold text-[#344054]">
                            2 Factor Auth
                        </span>
                        <div className="flex w-full justify-between md:w-1/2">
                            <StatusBadge>
                                <div className="size-1.5 rounded-xl bg-[currentColor]"></div>
                                Active
                            </StatusBadge>
                            <Button className="h-10 px-10">Change</Button>
                        </div>
                    </div>
                    <p className="text-sm text-[#344054]">
                        Secure your account with 2FA security. Once activated,
                        you will need to enter <br /> your password and a
                        special code that will be sent to you via email.
                    </p>
                </div>
            </section>
        </>
    );
}
