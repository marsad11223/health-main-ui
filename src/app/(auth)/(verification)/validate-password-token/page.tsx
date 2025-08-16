'use client';
import Loader from '@/components/ui/loader';
import { useValidatePasswordResetTokenMutation } from '@/store/api-slices/auth/auth-slice';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useCallback, useEffect } from 'react';
import { toast } from 'sonner';

export default function Page() {
    return (
        <Suspense>
            <Component />
        </Suspense>
    );
}

function Component() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const token = searchParams.get('token');
    const [validateTokenMutation, { isLoading, isSuccess, isError }] =
        useValidatePasswordResetTokenMutation();

    const validateToken = useCallback(async () => {
        if (token) {
            try {
                await validateTokenMutation({ token });
            } catch (error) {
                toast.error('Error validating token:', {
                    description: String(error),
                });
            }
        }
    }, [token, validateTokenMutation]);

    useEffect(() => {
        validateToken();
    }, [searchParams, validateToken]);

    useEffect(() => {
        if (isSuccess) {
            setTimeout(() => {
                router.push(`/reset-password?token=${token}`);
            }, 2000);
        }
    }, [isSuccess, router, token]);

    return (
        <div className="flex min-h-screen items-center justify-center">
            {isLoading ? (
                <div className="flex items-center justify-center py-20">
                    <Loader visible text="Verifying, Please wait..." />
                </div>
            ) : (
                <>
                    {isSuccess && (
                        <div className="space-y-4 text-center">
                            <p className="text-4xl font-bold">
                                Password Reset Token Verified.
                            </p>
                            <p className="text-2xl font-semibold">
                                Redirecting you to reset password page...
                            </p>
                        </div>
                    )}
                    {isError && (
                        <p className="text-4xl font-bold">
                            Invalid or expired token. Please try again.
                        </p>
                    )}
                </>
            )}
        </div>
    );
}
