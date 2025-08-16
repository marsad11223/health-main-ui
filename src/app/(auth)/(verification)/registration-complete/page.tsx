'use client';

import React, { Suspense } from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/lib/constants/routes';
import { useDispatch } from 'react-redux';
import { clearRegistrationInfo } from '@/store/api-slices/auth/registeration-slice';

function RegistrationCompleteContent() {
    const router = useRouter();
    const dispatch = useDispatch();

    const handleSubmit = () => {
        dispatch(clearRegistrationInfo());
        router.push(ROUTES.authentication.login);
    };

    return (
        <div>
            <div className="flex h-screen w-full flex-col items-center justify-center bg-[#F8F8FF]">
                <div className="mx-auto flex h-full w-full flex-col items-center justify-center rounded-lg bg-white px-6 md:h-[340px] md:w-[510px] md:p-0">
                    <div className="flex h-full w-full flex-col items-center justify-center px-6 md:p-0">
                        <Image
                            src="/auth/login/registration-complate.svg"
                            alt={'login image'}
                            className="rounded-lg object-cover object-center"
                            width={107}
                            height={96}
                        />
                        <p className="text-center text-[24px] font-bold text-black">
                            Registration successfully completed
                        </p>
                        <p className="mb-6 text-center text-[16px] font-normal text-[#667085]">
                            You may proceed to Sign In to your account using the
                            <br />
                            credentials sent to your email.
                        </p>
                        <div className="mt-4 w-10/12">
                            <Button
                                onClick={() => handleSubmit()}
                                type="submit"
                                variant={'submit'}
                                className="w-full"
                            >
                                Sign In
                            </Button>
                        </div>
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
