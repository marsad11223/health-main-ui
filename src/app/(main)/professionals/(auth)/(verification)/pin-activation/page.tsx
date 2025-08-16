'use client';

import React, { Suspense } from 'react';
import PinActivationForm from '@/components/features/auth/regulators-pin-activation-form';

function LoginVerificationContent() {
    return (
        <div className="flex h-screen w-full flex-col overflow-hidden bg-[#F8F8FF]">
            <PinActivationForm />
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
