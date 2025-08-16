import Image from 'next/image';
import OTPInput from './opt-input';
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import Loader from '@/components/ui/loader';

function maskPhoneNumber(phone: any) {
    return phone?.replace(/(\+\d{3})\d{4}(\d{3})/, '$1****$2');
}

export default function MohVerificationForm() {
    const [timer, setTimer] = useState(120); // 2 minutes in seconds
    const [isTimerExpired, setIsTimerExpired] = useState(false);
    const [resentOTP, setResentOTP] = useState(false);
    const [isChecked, setIsChecked] = useState(false);
    const [isValid, setIsValid] = useState(false);
    const [otpCode, setOtp] = useState<number | null>(null);
    const { user, handleAuth, isOtpLoading, isOtpError, otpError } = useAuth();

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(
                () => setTimer((prev) => prev - 1),
                1000,
            );
            return () => clearInterval(interval);
        } else {
            setIsTimerExpired(true);
        }
    }, [timer]);
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsValid(true);
        if (!otpCode) return;
        handleAuth(otpCode);
    };

    const handleOtpChange = (pin: any) => {
        console.log('OTP Entered:', pin);
        // Perform further actions with the OTP
        setOtp(Number(pin));
    };
    const handleCheckboxChange = () => {
        //e?.preventDefault();
        setIsChecked(!isChecked);
    };
    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    };
    return (
        <>
            {!isValid ? (
                <div className="flex h-full w-full flex-col items-center justify-center px-6 md:p-0">
                    <p className="text-center text-[32px] font-semibold text-primary-500">
                        OTP verification
                    </p>
                    <p className="mb-6 text-center text-[16px] font-normal text-[#667085]">
                        An 5 digit OTP code will be sent to your phone
                        <br /> number below.
                    </p>

                    <div className="w-full space-y-6 md:w-[430px]">
                        <div
                            onClick={(e) => {
                                e.preventDefault();
                                handleCheckboxChange();
                            }}
                            className="flex cursor-pointer flex-row items-center justify-between rounded-xl border border-primary-500 !bg-white px-4 shadow-[0_1px_3px_0px_rgba(16,24,40,0.1)]"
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
                                    <p>{maskPhoneNumber(user?.phone)}</p>
                                </div>
                            </div>
                            <div>
                                <div className="relative flex items-center justify-center">
                                    <input
                                        type="checkbox"
                                        checked={isChecked}
                                        onChange={handleCheckboxChange}
                                        className={`peer h-4 w-4 cursor-pointer appearance-none rounded-full border border-primary-500 p-0 opacity-100 ${isChecked ? 'bg-primary-500' : 'bg-gray-200'}`}
                                    />
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className={`pointer-events-none absolute h-3 w-3 text-white transition-opacity duration-200 ${
                                            isChecked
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
                            disabled={!isChecked}
                            className="w-full"
                        >
                            Send Code
                        </Button>
                    </div>
                </div>
            ) : (
                <div className="flex h-full w-full flex-col items-center justify-center">
                    <div className="mx-auto flex h-full w-full flex-col items-center justify-center rounded-lg bg-white px-6 md:h-[400px] md:w-[440px] md:p-0">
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
                                    onChange={handleOtpChange}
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
                                                    setTimer(120);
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
                                    type="submit"
                                    variant={'submit'}
                                    disabled={!otpCode}
                                    className="w-full"
                                >
                                    {isOtpLoading ? (
                                        <Loader visible />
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
