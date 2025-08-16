import React from 'react';
import Image from 'next/image';
import IdVerificationForm from '@/components/features/auth/id-verification-form';

export default function SignIn() {
    return (
        <div className="flex h-screen w-full overflow-hidden bg-[#F8F8FF] px-5 py-8">
            <div className="flex h-full w-full items-center justify-center rounded-xl lg:w-1/2">
                <IdVerificationForm />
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
