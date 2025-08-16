'use client';

import React, { Suspense } from 'react';
import VerificationForm from '@/components/features/auth/verification-form';

function LoginVerificationContent() {
    return (
        <div className="h-full w-full bg-[#F8F8FF]">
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
