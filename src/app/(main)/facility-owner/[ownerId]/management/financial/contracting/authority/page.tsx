'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { ROUTES } from '@/lib/constants/routes';
import { useRouter } from 'next/navigation';

export default function Authorities() {
    const [isChecked, setIsChecked] = useState(false);
    const router = useRouter();

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        setIsChecked(!isChecked);
    };
    return (
        <>
            <div className="container pt-4 md:pt-10">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            E-contract Application
                        </h1>
                        <p className="font-medium text-gray-500 md:font-semibold">
                            Start Your E-Contract Application
                        </p>
                    </div>
                </div>
            </div>
            <div className="mx-auto mt-40 flex h-full w-full max-w-xl flex-col items-center justify-center">
                <div className="mx-auto flex h-full w-full flex-col items-center justify-center rounded-lg bg-white p-6">
                    <div className="flex h-full w-full flex-col items-start justify-center px-6">
                        <p className="text-md text-start font-semibold text-[#101828]">
                            Select Insurance Provider
                        </p>

                        <>
                            <p className="mb-6 text-start text-sm font-normal text-[#667085]">
                                Choose the insurance company you’re contracting
                                with for your facility.
                            </p>
                            <div
                                onClick={() => setIsChecked(!isChecked)}
                                className={`flex w-full cursor-pointer flex-row items-center justify-between rounded-xl border bg-white p-4 px-4 shadow-[0_1px_3px_0px_rgba(16,24,40,0.1)] ${isChecked ? 'border-primary-500' : ''}`}
                            >
                                <div className="flex flex-row items-center">
                                    <div>
                                        <Image
                                            src="/icons/authority-logo.svg"
                                            alt={
                                                process.env
                                                    .NEXT_PUBLIC_APP_NAME || ''
                                            }
                                            width={86}
                                            height={26}
                                            className="object-fit mr-3"
                                        />
                                    </div>

                                    <div>
                                        <p className="font-semibold text-[#026AA2]">
                                            Social Health Authority
                                        </p>
                                        <p className="text-[#026AA2]">
                                            Public health coverage under UHC
                                        </p>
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
                        </>
                        <div className="mt-4 flex w-full flex-row gap-4">
                            <Button
                                onClick={() =>
                                    router.push(
                                        ROUTES.facilityOwner.dashboard('1')
                                            .management.financial.contracting
                                            .home,
                                    )
                                }
                                className="w-full"
                                variant={'outline'}
                            >
                                Go Back
                            </Button>
                            <Button
                                onClick={() =>
                                    router.push(
                                        ROUTES.facilityOwner.dashboard('1')
                                            .management.financial.contracting
                                            .terms,
                                    )
                                }
                                disabled={!isChecked}
                                className="w-full"
                            >
                                Confirm
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
