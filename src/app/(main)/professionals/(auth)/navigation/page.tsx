'use client';
import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/lib/constants/routes';

export default function AuthNav() {
    const router = useRouter();

    return (
        <div className="flex h-screen w-full overflow-hidden bg-white px-5 py-8">
            <div className="flex h-full w-full items-center justify-center rounded-xl lg:w-1/2">
                <div className="m-2 border-transparent">
                    <div>
                        <Image
                            src="/auth/login/logo.svg"
                            alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                            width={316}
                            height={42}
                            className="object-fit mx-auto my-8 min-w-[100px] md:m-8"
                        />
                    </div>
                    <p className="text-center text-[22px] font-medium tracking-wide text-[#101828] sm:text-[30px]">
                        Sign in to HealthPro As A<br /> Facility Owner
                    </p>
                    <p className="mb-8 mt-6 text-center text-[12px] font-normal text-[#667085] sm:mt-auto sm:text-[16px]">
                        Please select an action below to proceed.
                    </p>
                    <Button
                        variant={'submit'}
                        className="mb-3 w-full"
                        onClick={() =>
                            router.push(ROUTES.authentication.register)
                        }
                    >
                        Register
                    </Button>
                    <Button
                        variant={'outline'}
                        className="w-full"
                        onClick={() => router.push(ROUTES.authentication.login)}
                    >
                        Login
                    </Button>
                </div>
            </div>
            <div className="hidden h-full w-1/2 rounded-lg lg:block">
                <Image
                    src="/auth/login/login.svg"
                    alt="login image"
                    className="h-full w-full rounded-xl object-cover"
                    width={696}
                    height={812}
                    priority
                />
            </div>
        </div>
    );
}
