'use client';

import React, { Suspense } from 'react';
import VerificationForm from '@/components/features/auth/verification-form';
import { useSearchParams, usePathname } from 'next/navigation';
import Image from 'next/image';

function LoginVerificationContent() {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const action = searchParams.get('action');
    const moveToTop = pathname.startsWith('/professionals') && action == null;
    return (
        <div className="flex h-full w-full flex-col overflow-hidden bg-[#F8F8FF]">
            {moveToTop && (
                <div className="mx-auto mt-20 flex w-full max-w-[530px] items-start">
                    <Image
                        src="/auth/professionals/step-2.svg"
                        alt="login image"
                        className="h-full w-full object-cover"
                        width={530}
                        height={106}
                        priority
                    />
                </div>
            )}
            <VerificationForm />
        </div>
    );
}

export default function LoginVerification() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <LoginVerificationContent />
        </Suspense>
    );
}
