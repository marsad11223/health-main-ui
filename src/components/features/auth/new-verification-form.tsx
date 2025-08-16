import Image from 'next/image';
import OTPInput from './opt-input';
import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { LoaderIcon } from '@/assets/svgs';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
// import { ROUTES } from '@/lib/constants/routes';

function maskPhoneNumber(phone: any) {
    return phone?.replace(/(\+\d{3})\d{4}(\d{3})/, '$1****$2');
}

export default function VerificationForm({
    action,
    onSendCode,
    onVerifyOTP,
    isLoading,
}: {
    action?: string | null | undefined;
    onSendCode: (data: string) => Promise<boolean>;
    onVerifyOTP?: (data: any) => Promise<void> | undefined;
    isLoading?: boolean;
}) {
    const registerationData = useSelector(
        (state: RootState) => state.registerationAuth,
    );
    const router = useRouter();
    const pathname = usePathname();
    const [timer, setTimer] = useState(120); // 2 minutes in seconds
    const [isTimerExpired, setIsTimerExpired] = useState(false);
    const [selectedMethod, setSelectedMethod] = useState<'sms' | 'email'>(
        'sms',
    );
    const [isValid, setIsValid] = useState(false);
    const [otpCode, setOtp] = useState<string | null>(null);
    const [resentOTP, setResentOTP] = useState(false);
    const {
        user,
        //handleAuth,
        isOtpLoading,
        isOtpError,
        otpError,
    } = useAuth();

    useEffect(() => {
        if (isValid) {
            if (timer > 0) {
                const interval = setInterval(
                    () => setTimer((prev) => prev - 1),
                    1000,
                );
                return () => clearInterval(interval);
            } else {
                setIsTimerExpired(true);
            }
        }
    }, [timer, isValid]);

    useEffect(() => {
        // Check if the page was reloaded

        if (sessionStorage.getItem('reloaded')) {
            sessionStorage.removeItem('reloaded'); // Clear the flag
            router.back(); // Go back to the previous page
        }

        const handleBeforeUnload = () => {
            sessionStorage.setItem('reloaded', 'true'); // Set reload flag
        };

        window.addEventListener('beforeunload', handleBeforeUnload);

        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, [router]);

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const success = await onSendCode(selectedMethod);

        if (success) {
            setIsValid(true);
        }
    };

    const handleOTPSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!otpCode) return;
        if (onVerifyOTP) {
            await onVerifyOTP(otpCode);
        }
        // router.push(ROUTES.authentication.verificationComplete);
        //handleAuth(otpCode, action as string);
    };

    const handleOTPChange = (pin: any) => {
        setOtp(pin);
    };
    const handleCheckboxChange = (method: 'sms' | 'email') => {
        setSelectedMethod(method);
    };

    const handleReSendOTP = async () => {
        setResentOTP(true);
        setTimer(120); // Reset timer to 2 minutes
        setIsTimerExpired(false);
        await onSendCode(selectedMethod);
    };

    const moveToTop =
        (pathname.startsWith('/regulator') ||
            pathname.startsWith('/professionals')) &&
        action == null;
    return (
        <>
            {!isValid ? (
                <div
                    className={`flex h-full w-full flex-col items-center px-6 md:p-0 ${moveToTop ? 'mt-10 justify-start' : 'justify-center'}`}
                >
                    <p className="text-center text-[32px] font-semibold text-primary-500">
                        OTP verification
                    </p>
                    <p className="mb-6 text-center text-[16px] font-normal text-[#667085]">
                        {/*An 5 digit OTP code will be sent to your phone
                        <br /> number below.*/}
                        Please select a contact option below to receive an
                        <br /> OTP verification code.
                    </p>

                    <div className="w-full space-y-6 md:w-[430px]">
                        <div
                            onClick={() => handleCheckboxChange('sms')}
                            className={`flex cursor-pointer flex-row items-center justify-between rounded-xl bg-white px-4 shadow-[0_1px_3px_0px_rgba(16,24,40,0.1)] ${selectedMethod === 'sms' ? 'border border-primary-500' : ''}`}
                        >
                            <div className="flex h-[90px] flex-row items-center">
                                <div>
                                    <Image
                                        src="/icons/otp-icon.svg"
                                        alt={
                                            process.env.NEXT_PUBLIC_APP_NAME ||
                                            ''
                                        }
                                        width={40}
                                        height={40}
                                        className="object-fit mr-3"
                                    />
                                </div>

                                <div>
                                    <p>Send code to my Phone</p>
                                    <p>
                                        {registerationData.phone
                                            ? registerationData.phone
                                            : user?.phone
                                              ? maskPhoneNumber(user?.phone)
                                              : 'No phone number provided'}
                                    </p>
                                </div>
                            </div>
                            <div>
                                <div className="relative flex items-center justify-center">
                                    <input
                                        type="checkbox"
                                        checked={selectedMethod === 'sms'}
                                        onChange={() =>
                                            handleCheckboxChange('sms')
                                        }
                                        className={`peer h-4 w-4 cursor-pointer appearance-none rounded-full border border-primary-500 p-0 opacity-100 ${selectedMethod === 'sms' ? 'bg-primary-500' : 'bg-gray-200'}`}
                                    />
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className={`pointer-events-none absolute h-3 w-3 text-white transition-opacity duration-200 ${
                                            selectedMethod === 'sms'
                                                ? 'opacity-100'
                                                : 'opacity-0'
                                        }`}
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 4.707 9.293a1 1 0 00-1.414 1.414l4 4a1 1 0 001.414 0l8-8a1 1 0 000-1.414z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <div
                            onClick={() => handleCheckboxChange('email')}
                            className={`flex cursor-pointer flex-row items-center justify-between rounded-xl border bg-white px-4 shadow-[0_1px_3px_0px_rgba(16,24,40,0.1)] ${selectedMethod === 'email' ? 'border-primary-500' : ''}`}
                        >
                            <div className="flex h-[90px] flex-row items-center">
                                <div>
                                    <Image
                                        src="/icons/email-otp-icon.svg"
                                        alt={
                                            process.env.NEXT_PUBLIC_APP_NAME ||
                                            ''
                                        }
                                        width={40}
                                        height={40}
                                        className="object-fit mr-3"
                                    />
                                </div>

                                <div>
                                    <p>Send code to my email</p>
                                    <p>
                                        {registerationData.email
                                            ? registerationData.email
                                            : user?.email
                                              ? maskPhoneNumber(user?.email)
                                              : 'No email provided'}
                                    </p>
                                </div>
                            </div>
                            <div>
                                <div className="relative flex items-center justify-center">
                                    <input
                                        type="checkbox"
                                        checked={selectedMethod === 'email'}
                                        onChange={() =>
                                            handleCheckboxChange('email')
                                        }
                                        className={`peer h-4 w-4 cursor-pointer appearance-none rounded-full border border-primary-500 p-0 opacity-100 ${selectedMethod === 'email' ? 'bg-primary-500' : 'bg-gray-200'}`}
                                    />
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className={`pointer-events-none absolute h-3 w-3 text-white transition-opacity duration-200 ${
                                            selectedMethod === 'email'
                                                ? 'opacity-100'
                                                : 'opacity-0'
                                        }`}
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 4.707 9.293a1 1 0 00-1.414 1.414l4 4a1 1 0 001.414 0l8-8a1 1 0 000-1.414z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <Button
                            onClick={(e) => handleSubmit(e)}
                            variant={'submit'}
                            disabled={!selectedMethod || isLoading}
                            className="w-full"
                        >
                            {isLoading ? (
                                <LoaderIcon className="size-5 animate-spin" />
                            ) : (
                                'Send Code'
                            )}
                        </Button>
                    </div>
                </div>
            ) : (
                <div
                    className={`flex h-full w-full flex-col items-center ${moveToTop ? 'mt-10 justify-start' : 'justify-center'}`}
                >
                    <div className="md:p-0h-full mx-auto flex w-full flex-col items-center justify-center rounded-lg bg-white px-6 md:h-[400px] md:w-[440px]">
                        <p className="text-center text-[32px] font-semibold text-primary-500">
                            OTP verification
                        </p>
                        <p className="mb-6 text-center text-[16px] font-normal text-[#667085]">
                            We have sent an OTP to your phone
                            <br /> {user?.phone}
                        </p>
                        {isTimerExpired && (
                            <p className="mb-6 text-center text-[16px] font-normal text-red-500">
                                <span className="decoration-skip-ink-none text-custom-green-200 text-center text-base font-bold leading-6">
                                    Timer out
                                </span>
                            </p>
                        )}
                        {!isTimerExpired && (
                            <p className="mb-6 text-center text-[16px] font-normal text-[#667085]">
                                Your code will expire in{' '}
                                <span className="decoration-skip-ink-none text-custom-green-200 text-center text-base font-bold leading-6">
                                    {formatTime(timer)}
                                </span>
                            </p>
                        )}
                        <form id="otp-form" className="space-y-5 md:w-[380px]">
                            <div className="flex w-full justify-center space-x-2">
                                <OTPInput
                                    label="Enter OTP"
                                    id="otp-code"
                                    length={5}
                                    onChange={handleOTPChange}
                                    reset={resentOTP}
                                />
                            </div>
                            <div className="mb-5 mt-2 w-full">
                                <a className="text-secondary-700" href="#">
                                    <p
                                        className={`text-left text-sm ${resentOTP ? 'text-green-500' : 'text-[#475467]'}`}
                                    >
                                        {resentOTP
                                            ? 'A new OTP has been sent.'
                                            : 'Did not get OTP? '}
                                        {!resentOTP && (
                                            <span
                                                className="text-[#4264D0]"
                                                onClick={() => {
                                                    handleReSendOTP();
                                                }}
                                            >
                                                Resend
                                            </span>
                                        )}
                                    </p>
                                </a>
                            </div>
                            <div className="mt-4 w-full">
                                <Button
                                    onClick={(e) => handleOTPSubmit(e)}
                                    variant={'submit'}
                                    disabled={
                                        isLoading ||
                                        isTimerExpired ||
                                        !otpCode ||
                                        otpCode.toString().length !== 5
                                    }
                                    className="w-full"
                                >
                                    {isOtpLoading ? (
                                        <LoaderIcon className="size-5 animate-spin" />
                                    ) : (
                                        'Proceed'
                                    )}
                                </Button>
                                {isOtpError && (
                                    <p className="mt-2 text-center text-sm text-red-500">
                                        {(otpError as any)?.data?.message ||
                                            'OTP verification failed!'}
                                    </p>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
