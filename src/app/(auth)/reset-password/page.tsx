import React from 'react';
import Image from 'next/image';
import ResetPasswordForm from '@/components/features/auth/reset-password-form';

export default function ResetPassword() {
    return (
        <div className="flex h-screen w-full overflow-hidden bg-white px-5 py-8">
            <div className="flex h-full w-full items-center justify-center rounded-xl bg-[#F8F8FF] lg:w-1/2">
                <ResetPasswordForm />
            </div>
            <div className="hidden h-full w-1/2 rounded-lg lg:block">
                <Image
                    src="/auth/login/login.svg"
                    alt={'login image'}
                    className="h-full w-full rounded-xl object-cover"
                    width={696}
                    height={812}
                    priority
                />
            </div>
        </div>
    );
}
