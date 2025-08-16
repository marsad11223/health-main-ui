'use client';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { ROUTES } from '@/lib/constants/routes';
import { ChangePasswordModal } from '@/components/features/dashboard/security/change-password-modal';
import { AccountModal } from '@/components/features/dashboard/security/deactivate-account-modal';
export default function ClustersLayout() {
    const router = useRouter();
    const [deactivatedAccount, setDeactivateAccount] = useState<boolean>(false);
    const [accountModal, setAccountModal] = useState<boolean>(false);
    const [openChangePasswordModal, setChangePasswordModal] =
        useState<boolean>(false);

    return (
        <>
            <section className="mt-10 rounded-lg bg-white p-6">
                <p className="text-sm text-[#8C8C8C]">
                    These settings help keep your account secure.
                </p>

                <div>
                    <div className="mb-2 mt-5 flex w-full flex-col justify-between gap-y-4 md:flex-row md:gap-y-0 lg:w-3/4">
                        <div>
                            <span className="text-sm font-semibold text-[#344054]">
                                My Login History
                            </span>
                            <p className="text-sm text-[#344054]">
                                View all your login activity logs and review any
                                suspicious activity.
                            </p>
                        </div>
                        <div className="flex w-full items-center justify-between md:w-1/2">
                            <Button
                                className="h-10 md:w-[132px]"
                                onClick={() =>
                                    router.push(
                                        ROUTES.facilityOwner.dashboard('1')
                                            .settings.activityLogs,
                                    )
                                }
                            >
                                View
                            </Button>
                            <span className="text-sm font-normal text-[#4264D0]">
                                Last changed: Oct 2, 2019
                            </span>
                        </div>
                    </div>
                </div>
                <div>
                    <div className="mb-2 mt-5 flex w-full flex-col justify-between gap-y-4 md:flex-row md:gap-y-0 lg:w-3/4">
                        <div>
                            <span className="text-sm font-semibold text-[#344054]">
                                Change Password
                            </span>
                            <p className="text-sm text-[#344054]">
                                unique password to protect your account.
                            </p>
                        </div>
                        <div className="flex w-full justify-between md:w-1/2">
                            <Button
                                className="h-10 px-10 md:w-[132px]"
                                onClick={() => setChangePasswordModal(true)}
                            >
                                Change
                            </Button>
                        </div>
                    </div>
                </div>
                <div>
                    <div className="mb-2 mt-5 flex w-full flex-row justify-between md:w-1/2">
                        <div>
                            <span className="text-sm font-semibold text-[#344054]">
                                Deactivate Account
                            </span>
                            <p className="text-sm text-[#344054]">
                                Your access to this platform will be removed.
                            </p>
                        </div>
                        <div className="lg:w-1/6">
                            <Switch
                                checked={deactivatedAccount}
                                onCheckedChange={() =>
                                    setAccountModal(!accountModal)
                                }
                            />
                        </div>
                    </div>
                </div>
            </section>
            <ChangePasswordModal
                open={openChangePasswordModal}
                onOpenChange={() =>
                    setChangePasswordModal(!openChangePasswordModal)
                }
            />
            <AccountModal
                open={accountModal}
                onOpenChange={() => setAccountModal(!accountModal)}
                setDeactivateAccount={setDeactivateAccount}
            />
        </>
    );
}
