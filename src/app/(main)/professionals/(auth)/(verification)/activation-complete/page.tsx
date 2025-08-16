'use client';

import React, { Suspense } from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { ROUTES } from '@/lib/constants/routes';
import { useRouter, useSearchParams } from 'next/navigation';

function RegistrationCompleteContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const action = searchParams.get('action');

    return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#F8F8FF]">
            <div className="mx-auto flex h-full w-full flex-col items-center justify-center rounded-lg bg-white px-6 md:h-[500px] md:w-[570px] md:p-0">
                <div className="flex h-full w-full flex-col items-center justify-center px-6 md:p-0">
                    <Image
                        src="/auth/login/registration-complate.svg"
                        alt={'login image'}
                        className="rounded-lg object-cover object-center"
                        width={107}
                        height={96}
                    />
                    <p className="text-center text-[24px] font-bold text-black">
                        Your account has successfully been{' '}
                        {action === 'reset' ? 'updated' : 'created'}
                    </p>
                    <p className="mb-6 text-center text-[16px] font-normal text-[#667085]">
                        You may now proceed to sign in to your account
                    </p>

                    <div className="mt-4 w-10/12">
                        <Button
                            onClick={() =>
                                router.push(ROUTES.authentication.login)
                            }
                            className="w-full"
                        >
                            login
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function RegistrationComplete() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <RegistrationCompleteContent />
        </Suspense>
    );
}
