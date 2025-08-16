'use client';

import React, { Suspense } from 'react';
import RegistrationForm from '@/components/features/auth/registration-form';
import Header from '@/components/ui/header';

function RegisterContent() {
    return (
        <div className="flex flex-col">
            <Header hideNavigation={true} borderBottom />
            <div className="flex w-full flex-row overflow-hidden bg-[#F8F8FF] px-6">
                <RegistrationForm />
            </div>
        </div>
    );
}

export default function Register() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <RegisterContent />
        </Suspense>
    );
}
