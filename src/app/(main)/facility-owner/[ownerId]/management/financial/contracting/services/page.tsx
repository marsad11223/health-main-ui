'use client';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants/routes';
import { useRouter } from 'next/navigation';
import React from 'react';
import Image from 'next/image';
import { Categories } from './categories/index';

export default function Services() {
    const router = useRouter();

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
                <div className="mx-auto flex h-full w-full flex-col items-center justify-center rounded-lg px-2 py-6 md:px-12">
                    <div className="flex h-full w-full flex-col items-center justify-center md:px-6">
                        <Image
                            src="/icons/authority-logo.svg"
                            alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                            width={186}
                            height={55}
                            className="object-fit mt-5"
                        />
                        <p className="my-4 text-center text-lg font-semibold text-[#101828]">
                            Apply for a Contract
                        </p>

                        <p className="mb-2 text-center text-sm font-normal text-[#667085]">
                            Follow these five easy steps to acquire your
                            e-contract.
                        </p>
                        <Image
                            src="/images/contract-step-2.svg"
                            alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                            width={1024}
                            height={140}
                            className="object-fit w-full max-w-4xl"
                        />
                    </div>
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-lg bg-white px-2 py-6 md:px-12 lg:max-w-4xl">
                        <Categories />
                    </div>

                    <div className="mt-10 flex w-full max-w-4xl flex-col-reverse items-end justify-end gap-4 rounded-lg md:flex-row lg:gap-0">
                        <Button
                            onClick={() =>
                                router.push(
                                    ROUTES.facilityOwner.dashboard('1')
                                        .management.financial.contracting.home,
                                )
                            }
                            className="w-full lg:w-1/4"
                            variant={'outline'}
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={() =>
                                router.push(
                                    ROUTES.facilityOwner.dashboard('1')
                                        .management.financial.contracting
                                        .addFacility,
                                )
                            }
                            className="ml-0 w-full md:ml-5 lg:w-1/4"
                            variant={'outline'}
                        >
                            Previous
                        </Button>
                        <Button
                            onClick={() =>
                                router.push(
                                    ROUTES.facilityOwner.dashboard('1')
                                        .management.financial.contracting
                                        .addAccount,
                                )
                            }
                            className="ml-0 w-full bg-slate-500 md:ml-5 lg:w-1/4"
                        >
                            Proceed
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}
