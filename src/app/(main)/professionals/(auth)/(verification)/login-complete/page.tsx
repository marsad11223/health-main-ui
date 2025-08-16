'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { ROUTES } from '@/lib/constants/routes';
import { useRouter } from 'next/navigation';

export default function LoginComplete() {
    const router = useRouter();

    return (
        <div>
            <div className="flex h-screen w-full flex-col items-center justify-center bg-[#F8F8FF]">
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
                            Successfully Verified
                        </p>
                        <div className="mt-4 w-10/12">
                            <Button
                                onClick={() =>
                                    router.push(
                                        ROUTES.professionals.dashboard('1')
                                            .home,
                                    )
                                }
                                variant={'submit'}
                                className="w-full"
                            >
                                Proceed
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
