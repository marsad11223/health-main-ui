'use client';

import React from 'react';
import Image from 'next/image';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function ContractSuccess() {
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
            <div className="mx-auto mt-10 flex h-full w-full flex-col items-center justify-center">
                <div className="mx-auto flex h-full w-full flex-col items-center justify-center rounded-lg px-12 py-6">
                    <div className="flex h-full w-full flex-col items-center justify-center md:px-6">
                        <Image
                            src="/icons/authority-logo.svg"
                            alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                            width={186}
                            height={55}
                            className="object-fit mt-5"
                        />
                    </div>
                </div>
                <div className="mt-3 flex h-full w-full max-w-2xl flex-col items-center justify-center rounded-lg bg-white px-12 py-6">
                    <Image
                        src="/auth/login/registration-complate.svg"
                        alt={'login image'}
                        className="mb-3 rounded-lg object-cover object-center"
                        width={70}
                        height={60}
                    />
                    <span className="text-center text-lg font-semibold text-[#333333]">
                        Your application has been successfully
                        <br /> submitted!
                    </span>
                    <span className="mt-5 text-center text-lg font-semibold text-[#333333]">
                        What happens next?
                    </span>
                    <p className="mt-2 text-center text-sm font-normal leading-7 text-[#475467]">
                        Your request for [Witness Name] to sign the contract has
                        been sent <br /> successfully. They have 24 hours to
                        review and complete the signing process.
                    </p>
                    <Alert className="mb-5 mt-4 flex w-full flex-col items-center justify-start gap-2.5 rounded-lg border border-solid border-[#0270BD] bg-[#DAF0FF] px-3 py-3 md:px-6">
                        <AlertDescription className="w-full text-start text-sm leading-4 text-[#344053]">
                            <span className="text-xl leading-4">• </span>You’ll
                            receive a notification once the witness has signed.
                        </AlertDescription>
                        <AlertDescription className="mb-5 w-full text-start text-sm leading-4 text-[#344053]">
                            <span className="text-xl leading-4">• </span>If they
                            don’t sign within 24 hours, you can resend the
                            request.
                        </AlertDescription>
                    </Alert>
                </div>
            </div>
        </>
    );
}
