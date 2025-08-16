'use client';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants/routes';
import { useRouter } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import Loader from '@/components/ui/loader';
import { Card, CardContent } from '@/components/ui/card';
import { FrameScreen } from '../add-facility/facility-details/index';
import { Badge } from '@/components/ui/badge';
import { XIcon } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { InfoSecondry } from '@/assets/svgs';

export default function Summery() {
    const router = useRouter();
    const [selectedServices, setSelectedServices] = useState([
        'XIcon-Ray',
        'CT Scan',
        'MRI',
        'Ultrasound',
    ]);
    const [selectedServices2, setSelectedServices2] = useState([
        'Antenatal',
        'Normal Delivery',
        'Cesarean',
    ]);
    const [terms, setTerms] = useState(true);

    const removeService = (serviceToRemove: string) => {
        setSelectedServices((prev) =>
            prev.filter((service) => service !== serviceToRemove),
        );
    };
    const removeService2 = (serviceToRemove: string) => {
        setSelectedServices2((prev) =>
            prev.filter((service) => service !== serviceToRemove),
        );
    };
    const [dialogOpen, setDialogOpen] = useState<boolean>(false);
    const [data, setData] = useState<any>(null);
    const fetchFacilityDetails = async () => {
        return fetchFacilityData().then((resp) => setData(resp));
    };
    useEffect(() => {
        fetchFacilityDetails();
    }, []);

    const bankInfo = [
        [
            { label: 'Bank Name:', value: 'KCB Bank' },
            { label: 'Branch:', value: 'Sarit Centre' },
        ],
        [
            { label: 'Branch code:', value: '3637282' },
            { label: 'Acc Name:', value: 'Kenyatta Hospital' },
        ],
        [
            { label: 'Acc No:', value: '2243535646' },
            { label: '', value: '' },
        ],
    ];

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
                            src="/images/contract-step-4.svg"
                            alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                            width={1024}
                            height={140}
                            className="object-fit w-full max-w-4xl"
                        />
                    </div>
                    <div className="mt-3 flex h-full w-full max-w-4xl flex-col items-center justify-center rounded-lg bg-white px-2 py-6 md:px-12">
                        <div className="mb-3 w-full rounded-lg bg-[#F9FAFB] px-1 py-3 text-start">
                            <span className="text-lg font-semibold text-[#344054]">
                                Facility Details
                            </span>
                        </div>
                        <Accordion type="single" collapsible className="w-full">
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
                        <div className="mb-3 mt-5 w-full rounded-lg bg-[#F9FAFB] px-1 py-3 text-start">
                            <span className="text-lg font-semibold text-[#344054]">
                                Services
                            </span>
                        </div>
                        <Card className="flex w-full flex-col items-start justify-between overflow-hidden rounded-[10px] border border-solid border-[#cfd4dc] bg-white p-2.5">
                            <div className="flex w-[143px] items-center gap-2.5 px-px py-0">
                                <div className="font-text-sm-medium w-fit whitespace-nowrap text-gray-700">
                                    Radiology
                                </div>
                            </div>

                            <CardContent className="flex w-full items-start gap-2.5 p-0 px-3 py-3">
                                <div className="flex w-full flex-col items-start gap-1.5">
                                    <div className="font-text-sm-regular w-full text-gray-400">
                                        Selected Services
                                    </div>

                                    <div className="flex w-full flex-col items-start gap-1.5">
                                        <div className="bg-basewhite shadow-shadow-xs flex items-center gap-2 overflow-hidden rounded-lg border border-solid border-[#cfd4dc] px-3 py-2">
                                            <div className="flex flex-1 grow items-center gap-2">
                                                <div className="inline-flex flex-wrap items-center gap-1.5">
                                                    {selectedServices.map(
                                                        (service, index) => (
                                                            <Badge
                                                                key={index}
                                                                variant="outline"
                                                                className="bg-basewhite inline-flex items-center justify-center gap-[3px] rounded-md border border-solid border-[#cfd4dc] py-[3px] pl-2 pr-1"
                                                            >
                                                                <div className="inline-flex items-center gap-1">
                                                                    <span className="font-text-xs-medium w-fit whitespace-nowrap text-center text-gray-700">
                                                                        {
                                                                            service
                                                                        }
                                                                    </span>
                                                                </div>
                                                                <button
                                                                    className="inline-flex flex-col items-start overflow-hidden rounded-[3px] p-0.5"
                                                                    onClick={() =>
                                                                        removeService(
                                                                            service,
                                                                        )
                                                                    }
                                                                >
                                                                    <XIcon className="h-2.5 w-2.5 text-gray-700" />
                                                                </button>
                                                            </Badge>
                                                        ),
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="mt-4 flex w-full flex-col items-start justify-between overflow-hidden rounded-[10px] border border-solid border-[#cfd4dc] bg-white p-2.5">
                            <div className="flex w-[143px] items-center gap-2.5 px-px py-0">
                                <div className="font-text-sm-medium w-fit whitespace-nowrap text-gray-700">
                                    Maternity Care
                                </div>
                            </div>

                            <CardContent className="flex w-full items-start gap-2.5 p-0 px-3 py-3">
                                <div className="flex w-full flex-col items-start gap-1.5">
                                    <div className="font-text-sm-regular text-gray-400">
                                        Selected Services
                                    </div>

                                    <div className="flex w-full flex-col items-start gap-1.5">
                                        <div className="bg-basewhite shadow-shadow-xs flex items-center gap-2 overflow-hidden rounded-lg border border-solid border-[#cfd4dc] px-3 py-2">
                                            <div className="flex flex-1 grow items-center gap-2">
                                                <div className="inline-flex flex-wrap items-center gap-1.5">
                                                    {selectedServices2.map(
                                                        (service, index) => (
                                                            <Badge
                                                                key={index}
                                                                variant="outline"
                                                                className="bg-basewhite inline-flex items-center justify-center gap-[3px] rounded-md border border-solid border-[#cfd4dc] py-[3px] pl-2 pr-1"
                                                            >
                                                                <div className="inline-flex items-center gap-1">
                                                                    <span className="font-text-xs-medium w-fit whitespace-nowrap text-center text-gray-700">
                                                                        {
                                                                            service
                                                                        }
                                                                    </span>
                                                                </div>
                                                                <button
                                                                    className="inline-flex flex-col items-start overflow-hidden rounded-[3px] p-0.5"
                                                                    onClick={() =>
                                                                        removeService2(
                                                                            service,
                                                                        )
                                                                    }
                                                                >
                                                                    <XIcon className="h-2.5 w-2.5 text-gray-700" />
                                                                </button>
                                                            </Badge>
                                                        ),
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        <div className="mb-3 mt-5 w-full rounded-lg bg-[#F9FAFB] px-1 py-3 text-start">
                            <span className="text-lg font-semibold text-[#344054]">
                                Bank Details
                            </span>
                        </div>
                        <Card className="mt-2 w-full max-w-4xl rounded-lg border border-solid border-[#eaecf0] bg-white">
                            <CardContent className="p-5">
                                {bankInfo.map((row, rowIndex) => (
                                    <React.Fragment key={`row-${rowIndex}`}>
                                        <div className="flex flex-wrap gap-2.5 py-2.5">
                                            {row.map((item, itemIndex) => (
                                                <div
                                                    key={`item-${rowIndex}-${itemIndex}`}
                                                    className="min-w-lg flex-1"
                                                >
                                                    {item.label && (
                                                        <div className="text-sm font-normal leading-7 text-[#344053]">
                                                            <span className="font-normal text-[#344053]">
                                                                {item.label}
                                                                &nbsp;&nbsp;&nbsp;&nbsp;
                                                            </span>
                                                            <span className="font-semibold">
                                                                {item.value}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                        {rowIndex < bankInfo.length - 1 && (
                                            <Separator className="my-1" />
                                        )}
                                    </React.Fragment>
                                ))}
                            </CardContent>
                        </Card>
                        <div className="mb-3 mt-5 w-full rounded-lg bg-[#F9FAFB] px-1 py-3 text-start">
                            <span className="text-lg font-semibold text-[#344054]">
                                Signatories
                            </span>
                        </div>
                        <Card className="mt-2 w-full max-w-4xl rounded-lg border border-solid border-[#eaecf0] bg-white">
                            <CardContent className="p-5">
                                {bankInfo.map((row, rowIndex) => (
                                    <React.Fragment key={`row-${rowIndex}`}>
                                        <div className="flex flex-wrap gap-2.5 py-2.5">
                                            {row.map((item, itemIndex) => (
                                                <div
                                                    key={`item-${rowIndex}-${itemIndex}`}
                                                    className="min-w-lg flex-1"
                                                >
                                                    {item.label && (
                                                        <div className="text-sm font-normal leading-7 text-[#344053]">
                                                            <span className="font-normal text-[#344053]">
                                                                {item.label}
                                                                &nbsp;&nbsp;&nbsp;&nbsp;
                                                            </span>
                                                            <span className="font-semibold">
                                                                {item.value}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                        {rowIndex < bankInfo.length - 1 && (
                                            <Separator className="my-1" />
                                        )}
                                    </React.Fragment>
                                ))}
                            </CardContent>
                        </Card>
                        <Alert className="mt-4 flex w-full items-center gap-2.5 rounded-[10px] border border-solid border-[#0270BD] bg-[#DAF0FF] px-3 py-3">
                            <div className="flex-shrink-0">
                                <div className="bg-yellow-25 relative flex h-14 w-14 items-center justify-center rounded-[28px]">
                                    <Checkbox
                                        checked={terms}
                                        onCheckedChange={() => setTerms(!terms)}
                                        aria-label=""
                                        name="alert"
                                        id="alert"
                                    />
                                </div>
                            </div>

                            <AlertDescription className="text-sm leading-7 text-[#344053]">
                                I hereby declare that the information presented
                                in this form is correct and true to the best of
                                my knowledge and information. In case any
                                information given proves to be false or
                                incorrect, I shall be responsible for the legal
                                and financial consequences.
                            </AlertDescription>
                        </Alert>
                    </div>
                    <div className="mt-10 flex w-full max-w-4xl flex-col-reverse items-end justify-end gap-4 rounded-lg md:flex-row lg:gap-0">
                        <Button
                            onClick={() => {
                                setDialogOpen(true);
                            }}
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
                                        .contractSuccess,
                                )
                            }
                            disabled={!data && !terms}
                            className="ml-0 w-full md:ml-5 lg:w-1/4"
                        >
                            Submit Application
                        </Button>
                    </div>
                </div>
            </div>
            <Dialog open={dialogOpen} onOpenChange={() => setDialogOpen(false)}>
                <DialogContent className="flex w-full max-w-xl justify-center">
                    <DialogHeader className="flex w-full items-center justify-center">
                        <InfoSecondry />
                        <DialogTitle className="text-center leading-8">
                            Are You Sure You Want to
                            <br /> Cancel?
                        </DialogTitle>
                        <DialogDescription className="text-center text-sm font-normal leading-6 text-gray-500">
                            You&lsquo;re about to cancel the e-contracting
                            process. Any unsaved progress will be lost, and you
                            will need to start over if you wish to proceed
                            later.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="mt-10 flex w-full gap-5">
                        <Button
                            onClick={() => {
                                setDialogOpen(false);
                                router.push(
                                    ROUTES.facilityOwner.dashboard('1')
                                        .management.financial.contracting
                                        .summary,
                                );
                            }}
                            className="w-full"
                            variant={'outline'}
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={() =>
                                router.push(
                                    ROUTES.facilityOwner.dashboard('1')
                                        .management.financial.contracting.home,
                                )
                            }
                            disabled={!data}
                            className="w-full"
                        >
                            Proceed
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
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
