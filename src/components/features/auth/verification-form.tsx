import Image from 'next/image';
import OTPInput from './opt-input';
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { LoaderIcon } from '@/assets/svgs';

function maskPhoneNumber(phone: any) {
    return phone?.replace(/(\+\d{3})\d{4}(\d{3})/, '$1****$2');
}

function maskEmail(email: any) {
    if (!email) return '';
    const [user, domain] = email.split('@');
    if (user.length <= 2) {
        return '*@' + domain;
    }
    return `${user[0]}${'*'.repeat(user.length - 2)}${user[user.length - 1]}@${domain}`;
}

export default function VerificationForm() {
    const router = useRouter();
    const timerRef = useRef(120); // useRef instead of useState
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const [displayTimer, setDisplayTimer] = useState(120); // For UI updates
    const [isTimerExpired, setIsTimerExpired] = useState(false);
    const [isValid, setIsValid] = useState(false);
    const [otpCode, setOtp] = useState<number | null>(null);
    const [resentOTP, setResentOTP] = useState(false);
    const { user, handleAuth, isOtpLoading, isOtpError, otpError } = useAuth();

    // New state for method selection
    const [selectedMethod, setSelectedMethod] = useState<'sms' | 'email'>(
        'sms',
    );

    const startTimer = () => {
        if (intervalRef.current) clearInterval(intervalRef.current);

        intervalRef.current = setInterval(() => {
            if (timerRef.current > 0) {
                timerRef.current -= 1;
                setDisplayTimer(timerRef.current);
            } else {
                clearInterval(intervalRef.current as NodeJS.Timeout);
                setIsTimerExpired(true);
            }
        }, 1000);
    };

    useEffect(() => {
        startTimer();
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, []);

    const resetTimer = () => {
        timerRef.current = 120;
        setDisplayTimer(120);
        setIsTimerExpired(false);
        startTimer();
    };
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
        setIsValid(true);
        if (!otpCode) return;

        handleAuth(otpCode);
    };

    const handleOTPChange = (pin: any) => {
        setOtp(Number(pin));
    };

    return (
        <>
            {!isValid ? (
                <div
                    className={`'mt-10 flex h-full w-full flex-col items-center justify-center px-6 md:p-0`}
                >
                    <p className="text-center text-[32px] font-semibold text-primary-500">
                        OTP verification
                    </p>
                    <p className="mb-6 text-center text-[16px] font-normal text-[#667085]">
                        An 5 digit OTP code will be sent to your phone
                        <br /> number or email below.
                    </p>

                    <div className="w-full space-y-6 md:w-[430px]">
                        <div className="space-y-4">
                            <div
                                onClick={() => setSelectedMethod('sms')}
                                className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 shadow-sm ${
                                    selectedMethod === 'sms'
                                        ? 'border-primary-500 bg-white'
                                        : 'border-gray-300'
                                }`}
                            >
                                <div className="flex items-center">
                                    <Image
                                        src="/icons/otp-icon.svg"
                                        alt="SMS"
                                        width={40}
                                        height={40}
                                        className="mr-3"
                                    />
                                    <div>
                                        <p>Send code to my Phone</p>
                                        <p>{maskPhoneNumber(user?.phone)}</p>
                                    </div>
                                </div>
                                <input
                                    type="checkbox"
                                    readOnly
                                    checked={selectedMethod === 'sms'}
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
                            <div
                                onClick={() => setSelectedMethod('email')}
                                className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 shadow-sm ${
                                    selectedMethod === 'email'
                                        ? 'border-primary-500 bg-white'
                                        : 'border-gray-300'
                                }`}
                            >
                                <div className="flex items-center">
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
                                    <div>
                                        <p>Send code to my Email</p>
                                        <p>
                                            {maskEmail(
                                                user?.username || user?.email,
                                            )}
                                        </p>
                                    </div>
                                </div>
                                <input
                                    type="checkbox"
                                    readOnly
                                    checked={selectedMethod === 'email'}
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
                        <Button
                            onClick={(e) => handleSubmit(e)}
                            variant={'submit'}
                            className="w-full"
                        >
                            Send Code
                        </Button>
                    </div>
                </div>
            ) : (
                <div
                    className={`mt-10 flex h-full w-full flex-col items-center justify-center`}
                >
                    <div className="md:p-0h-full mx-auto flex w-full flex-col items-center justify-center rounded-lg bg-white px-6 md:h-[400px] md:w-[440px]">
                        <p className="text-center text-[32px] font-semibold text-primary-500">
                            OTP verification
                        </p>
                        <p className="mb-6 text-center text-[16px] font-normal text-[#667085]">
                            We have sent an OTP to your{' '}
                            {selectedMethod === 'sms' ? 'phone' : 'email'}
                            <br />{' '}
                            {selectedMethod === 'sms'
                                ? user?.phone
                                : user?.email}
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
                                    {formatTime(displayTimer)}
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
                                                    setResentOTP(true);
                                                    resetTimer();
                                                    setIsTimerExpired(false);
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
                                    onClick={(e) => handleSubmit(e)}
                                    variant={'submit'}
                                    disabled={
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
