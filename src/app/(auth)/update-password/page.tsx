'use client';

import ResetPasswordForm from '@/components/features/auth/reset-password-form';

export default function ResetPasswordPage() {
    // const searchParams = use(props.searchParams);
    // const reset_key = searchParams.reset_key as string;

    return (
        <div className="absolute left-0 top-0 z-50 h-screen w-full overflow-hidden">
            <ResetPasswordForm />
        </div>
    );
}
