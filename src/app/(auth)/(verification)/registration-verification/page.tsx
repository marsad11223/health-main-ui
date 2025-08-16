'use client';

import React, { Suspense } from 'react';
import VerificationForm from '@/components/features/auth/new-verification-form';
import {
    setOtpRecord,
    setRegistrationFormData,
    useRegisterationOTPVerifyMutation,
    useSendVerificationCodeMutation,
} from '@/store/api-slices/auth/registeration-slice';

import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { useRouter } from 'next/navigation';

function LoginVerificationContent() {
    // get the registeration data from redux store // ->  registrationSlice
    const router = useRouter();
    const dispatch = useDispatch();
    const registerationData = useSelector(
        (state: RootState) => state.registerationAuth,
    );

    const [sendVerificationCode, { isLoading: sentLoading }] =
        useSendVerificationCodeMutation();
    const [registerationOTPVerify, { isLoading: otpLoading }] =
        useRegisterationOTPVerifyMutation();

    const handleSendCode = async (mode: string) => {
        try {
            const res = await sendVerificationCode({
                identification_type:
                    registerationData.identification_type || '',
                identification_number:
                    registerationData.identification_number || '',
                mode: mode,
            });

            const OTPRecord =
                (res.data?.message as { otp_record?: string })?.otp_record ||
                '';

            if (res.data?.status === 'success') {
                toast.success('Verification code sent!');
                dispatch(setOtpRecord(OTPRecord));
                return true; // ✅ success
            } else {
                toast.error(
                    res.data?.message || 'Failed to send verification code.',
                );
                return false;
            }
        } catch (error: any) {
            toast.error(error?.response?.data?.message || 'Server error');
            return false;
        }
    };

    const onVerifyOTP = async (otp: string) => {
        const res = await registerationOTPVerify({
            otp_record: registerationData.otp_record,
            otp: otp,
            token_data: {
                identification_type: registerationData.identification_type,
                identification_number: registerationData.identification_number,
            },
        });

        if (!res.data?.success) {
            toast.error(res.data?.message || 'Failed to verify OTP.');
        } else {
            toast.success('OTP verified successfully!');
            // navigate to next step\

            dispatch(setRegistrationFormData(res.data?.message));

            router.push('/facility-owner/register');
        }
    };

    return (
        <div className="h-full w-full bg-[#F8F8FF]">
            <VerificationForm
                onSendCode={handleSendCode}
                onVerifyOTP={onVerifyOTP}
                isLoading={otpLoading || sentLoading}
            />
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
