import React from 'react';
import ResetPasswordForm from '@/components/features/auth/moh-reset-password-form';

export default function ResetPassword() {
    return (
        <div className="flex h-screen w-full flex-row overflow-hidden bg-[#F8F8FF] px-6 py-10">
            <ResetPasswordForm />
        </div>
    );
}
