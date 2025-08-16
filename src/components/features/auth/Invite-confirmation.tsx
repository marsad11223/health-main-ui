'use client';
import Loader from '@/components/ui/loader';
import { ROUTES } from '@/lib/constants/routes';
import {
    setInvitedUserData,
    setRegistrationRole,
    useVerifyInivitationTokenQuery,
} from '@/store/api-slices/auth/registeration-slice';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useDispatch } from 'react-redux';

const InviteConfirmation = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const [status, setStatus] = useState<'pending' | 'rejected'>('pending');
    const token = useSearchParams().get('token') || '';

    const { data, isLoading } = useVerifyInivitationTokenQuery({
        token,
    });

    const handleAccept = () => {
        dispatch(setRegistrationRole(data?.data?.invitation?.role));
        dispatch(setInvitedUserData(data.data));

        router.push(ROUTES.authentication.idVerification);
    };

    const handleReject = () => {
        setStatus('rejected');
    };

    if (isLoading) {
        return (
            <section className="mx-auto flex h-full items-center justify-center">
                <div className="min-w-[24rem] rounded-lg bg-white p-6 shadow-md">
                    <Loader visible />
                </div>
            </section>
        );
    }

    return (
        <section className="mx-auto flex h-full items-center justify-center">
            <div className="min-w-[24rem] rounded-lg bg-white p-6 shadow-md">
                <div className="flex items-center justify-center">
                    {status === 'rejected' ? (
                        <div className="mb-4 rounded-full bg-red-500 p-4">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-10 w-10 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </div>
                    ) : (
                        <div className="mb-4 rounded-full bg-green-500 p-4">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-10 w-10 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                />
                            </svg>
                        </div>
                    )}
                </div>

                <h1 className="mb-2 text-center text-2xl font-bold">
                    {status === 'pending'
                        ? 'Invite Confirmation'
                        : 'Invitation Declined'}
                </h1>

                <p className="mb-4 text-center text-gray-600">
                    {status === 'pending'
                        ? `You are invited to join HealthPro in the role of ${data?.data?.invitation?.role} for:`
                        : 'You have declined the invitation.'}
                </p>

                <div className="mb-4 w-full rounded-lg border border-blue-100 bg-blue-50 p-4">
                    <h2 className="mb-1 text-lg font-medium">
                        Organization Name:
                    </h2>
                    <p className="text-gray-500">
                        {data?.data?.organization?.name}
                    </p>
                </div>

                {status === 'pending' && (
                    <>
                        <p className="mb-6 text-center text-gray-600">
                            Click &quot;accept&quot; below to register and
                            create your account
                        </p>

                        <div className="flex w-full gap-4">
                            <button
                                onClick={handleReject}
                                className="flex-1 rounded-md border border-blue-400 py-2 font-medium text-blue-500 transition-colors hover:bg-blue-50"
                            >
                                Reject
                            </button>
                            <button
                                onClick={handleAccept}
                                className="flex-1 rounded-md bg-blue-500 py-2 font-medium text-white transition-colors hover:bg-blue-600"
                            >
                                Accept
                            </button>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
};

export default InviteConfirmation;
