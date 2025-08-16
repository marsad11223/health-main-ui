'use client';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants/routes';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import React, { useState } from 'react';
import Image from 'next/image';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown } from 'lucide-react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import Loader from '@/components/ui/loader';
import { FrameScreen } from './facility-details/index';
export default function Authorities() {
    const router = useRouter();
    const [data, setData] = useState<any>(null);
    const [selectedFacility, setFacility] = React.useState<string>('');
    const fetchFacilityDetails = async () => {
        return fetchFacilityData().then((resp) => setData(resp));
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
                            src="/images/contract-step-1.svg"
                            alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                            width={1024}
                            height={140}
                            className="object-fit w-full max-w-4xl"
                        />
                    </div>
                    <div className="flex h-full w-full max-w-4xl flex-col items-center justify-center rounded-lg bg-white px-2 py-6 md:px-12">
                        <div className="mx-auto w-full md:w-1/2">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        className="w-full border border-[#D0D5DD]"
                                        variant={'outline'}
                                    >
                                        <div className="flex w-full flex-row items-center justify-between">
                                            <span className="text-[#667085]">
                                                {selectedFacility ||
                                                    'Select facility'}
                                            </span>
                                            <ChevronDown strokeWidth={2} />
                                        </div>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-96">
                                    <DropdownMenuItem
                                        className="focus:bg-inherit focus:text-black"
                                        onClick={() =>
                                            setFacility(
                                                'Kenyatta National Hospital',
                                            )
                                        }
                                    >
                                        <div className="w-full">
                                            Kenyatta National Hospital
                                        </div>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <Button
                                onClick={() => fetchFacilityDetails()}
                                disabled={!selectedFacility}
                                className="mx-auto my-10 flex w-full items-center justify-center md:w-1/2"
                            >
                                <Plus strokeWidth={2.5} />
                                <span>Fetch facility</span>
                            </Button>
                        </div>
                    </div>
                    {data && (
                        <div className="mt-3 flex h-full w-full max-w-4xl flex-col items-center justify-center rounded-lg bg-white px-2 py-6 md:px-12">
                            <Accordion
                                type="single"
                                collapsible
                                className="w-full"
                            >
                                <AccordionItem value="item-1">
                                    <AccordionTrigger className="h-14 bg-gray-50 px-4 text-lg font-semibold text-[#344054] no-underline">
                                        Kenyatta National Hospital
                                    </AccordionTrigger>
                                    <AccordionContent className="mt-4">
                                        {data ? (
                                            <FrameScreen data={data} />
                                        ) : (
                                            <Loader visible={true} />
                                        )}
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </div>
                    )}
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
                                        .services,
                                )
                            }
                            disabled={!data}
                            className="ml-0 w-full disabled:bg-slate-500 md:ml-5 lg:w-1/4"
                        >
                            Confirm details and proceed
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}

//dummy data for facility details
async function fetchFacilityData(): Promise<{
    sectionTitles: string[];
    title: string;
    name: string;
    facilityInfo: {
        label: string;
        value: number;
        info: { label: string; value: string }[];
    };
    licenseData: { label: string; value: string }[];
    locationData: {
        label: string;
        value: string;
        info: { label: string; value: string }[];
    };
    contactInfo: { label: string; value: string }[];
    personalInfo: { label: string; value: string; width?: string }[];
}> {
    return {
        sectionTitles: [
            'Facility details',
            'License Details',
            'Location details',
            'Contact details',
            'Owner details',
        ],
        title: 'Designation',
        name: 'Director/CEO',
        facilityInfo: {
            info: [
                {
                    label: 'Facility Name:',
                    value: 'Kenyatta National Hospital',
                },
                { label: 'Facility ID:', value: '282829' },
            ],
            label: 'Physical Bed Count',
            value: 102,
        },
        licenseData: [
            { label: 'Pharmacy License:', value: 'PHM-KE-092345' },
            { label: 'Laboratory License:', value: 'LAB-KE-847201' },
        ],
        locationData: {
            info: [
                { label: 'County:', value: 'Nairobi' },
                { label: 'Sub County:', value: "Lang'ata" },
            ],
            label: 'Ward',
            value: 'Karen Ward',
        },
        contactInfo: [
            { label: 'Official Mobile No:', value: '+254 700 800 000' },
            { label: 'Postal Address:', value: 'P.O Box 146737-0100' },
        ],
        personalInfo: [
            { label: 'Names:', value: 'James Makau', width: 'w-[430px]' },
            { label: 'ID No:', value: '2345617', width: 'w-[332px]' },
        ],
    };
}
