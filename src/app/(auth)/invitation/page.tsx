'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/lib/constants/routes';
export default function ResetPassword() {
    const router = useRouter();
    const handleAccept = () => {
        router.push(ROUTES.authentication.idVerification);
    };
    return (
        <div className="flex h-screen w-full flex-row overflow-hidden bg-[#F8F8FF] px-6 py-10">
            <div className="mx-auto my-auto flex h-auto flex-col items-center justify-center bg-white p-6">
                <Image
                    src="/auth/login/registration-complate.svg"
                    alt={'login image'}
                    className="rounded-lg object-cover object-center"
                    width={107}
                    height={96}
                />
                <div className="m-2 border-transparent px-5">
                    <p className="my-5 text-center text-[22px] font-medium tracking-wide text-[#101828] sm:text-[30px]">
                        Invite Confirmation
                    </p>
                    <p className="mb-8 mt-6 text-center text-[12px] font-normal text-[#667085] sm:mt-auto sm:text-[16px]">
                        You are invited to join HealthPro in the role of
                        Organization/
                        <br />
                        Facility Owner for:
                    </p>
                    <div className="mb-5 flex flex-col items-center justify-center rounded-lg border border-[#23B59C] bg-[#23B59C] bg-opacity-10 p-6">
                        <p className="text-md font-bold">Organization Name:</p>
                        <p className="text-sm leading-6 text-[#23B59C]">
                            Lorem ipsum dolor sit amet
                        </p>
                    </div>
                    <p className="text-center text-sm">
                        Click “accept” below to register and create your account
                    </p>
                    <div className="mt-5 flex flex-row gap-10">
                        <Button variant={'outline'} className="w-full">
                            Reject
                        </Button>
                        <Button
                            variant={'submit'}
                            className="w-full"
                            onClick={handleAccept}
                        >
                            Accept
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
