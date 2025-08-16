'use client';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants/routes';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import Image from 'next/image';
import { BankModal } from '@/components/features/dashboard/banks/banks-modal';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { CopyIcon } from 'lucide-react';
export default function AddContract() {
    const router = useRouter();
    const [showAdd, setShowAdd] = useState(false);
    const formFields = [
        {
            id: 'owner-names',
            label: 'Owner names',
            placeholder: 'Enter your witnesses names',
        },
        {
            id: 'email-address',
            label: 'Email address',
            placeholder: 'Enter your witnesses email address',
        },
    ];

    const generatedLink =
        'https://econtracting/sha.go.ke/contract-ct262782HVX/co-sign';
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

                    <div className="flex h-full w-full max-w-4xl flex-col items-center justify-center rounded-lg bg-white px-2 py-6 md:px-12">
                        <div className="mb-3 w-full rounded-lg bg-[#F9FAFB] px-1 py-3 text-start">
                            <span className="text-lg font-semibold text-[#344054]">
                                Contract Terms & Conditions
                            </span>
                        </div>
                        <div className="mt-3 inline-flex flex-col items-start gap-2.5 px-2 py-1.5">
                            <div className="h-full w-full rounded-[10px] bg-cover bg-center">
                                <Image
                                    src="/home/contract.png"
                                    alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                                    width={830}
                                    height={810}
                                    className="object-fit w-full max-w-4xl"
                                />
                            </div>
                        </div>
                        <div className="mb-3 mt-3 w-full rounded-lg bg-[#F9FAFB] px-1 py-3 text-start">
                            <span className="text-lg font-semibold text-[#344054]">
                                Authorization & Signature
                            </span>
                        </div>
                        <div className="w-full">
                            <p className="mb-2 text-left text-sm font-normal text-[#667085]">
                                Your digital signature is legally binding.
                                Ensure all details are correct before
                                submitting.
                            </p>
                        </div>
                        <div className="relative flex w-full p-2.5">
                            <div className="w-full max-w-4xl">
                                <div className="p-2">
                                    <div className="flex w-full flex-col gap-1.5">
                                        <Label
                                            htmlFor="signature-input"
                                            className="text-sm font-medium text-gray-700"
                                        >
                                            E-Signature
                                        </Label>

                                        <Card className="shadow-shadow-xs border border-solid border-[#cfd4dc]">
                                            <CardContent className="relative min-h-[160px] p-3.5">
                                                <div className="text-base text-gray-500">
                                                    Sign here...
                                                </div>
                                                <Image
                                                    src="/home/signature.png"
                                                    alt={
                                                        process.env
                                                            .NEXT_PUBLIC_APP_NAME ||
                                                        ''
                                                    }
                                                    width={101}
                                                    height={101}
                                                    className="object-fit"
                                                />
                                            </CardContent>
                                        </Card>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mb-3 mt-3 w-full rounded-lg bg-[#F9FAFB] px-1 py-3 text-start">
                            <span className="text-lg font-semibold text-[#344054]">
                                Declaration & Submission
                            </span>
                        </div>
                        <Alert className="mt-4 flex w-full items-center gap-2.5 rounded-[10px] border border-solid border-[#0270BD] bg-[#DAF0FF] px-3 py-3">
                            <div className="flex-shrink-0">
                                <div className="bg-yellow-25 relative flex h-14 w-14 items-center justify-center rounded-[28px]">
                                    <Checkbox
                                        checked={true}
                                        //onCheckedChange={}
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
                        <div className="mt-5 w-full max-w-4xl overflow-hidden rounded-lg border border-solid border-[#cccccc]">
                            <Card className="flex h-auto w-full max-w-4xl flex-col items-center gap-2.5 overflow-hidden rounded-lg border-none bg-white px-2 pb-8 pt-0 md:px-16">
                                <CardContent className="flex w-full flex-col pt-2.5">
                                    <div className="flex w-full flex-col items-center gap-[9px] self-stretch">
                                        <div className="flex w-full flex-col items-center self-stretch p-2.5">
                                            <div className="flex w-full max-w-[463px] flex-1 grow flex-col items-start">
                                                <h2 className="self-stretch text-center text-xl font-semibold leading-8 tracking-[0] text-gray-900">
                                                    Enter Owner Details
                                                </h2>
                                            </div>

                                            <p className="mt-1 flex-1 self-stretch text-center text-[15px] font-normal leading-7 tracking-[0] text-[#475466]">
                                                This contract requires a witness
                                                to review and sign before final
                                                submission. A senior
                                                representative authorized to
                                                sign on behalf of your facility
                                                (e.g., Director, CEO, or Medical
                                                Superintendent).
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mx-auto mt-3 flex w-full max-w-lg flex-col items-center justify-center space-y-3 px-2.5 py-0">
                                        {formFields.map((field) => (
                                            <div
                                                key={field.id}
                                                className="w-full"
                                            >
                                                <div className="w-full space-y-1.5">
                                                    <Input
                                                        label={field?.label}
                                                        className="w-full"
                                                        id={field.id}
                                                        placeholder={
                                                            field.placeholder
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex w-full flex-col-reverse items-start gap-4 pb-0 pl-0 pr-8 pt-5 md:flex-row md:pl-[31px]">
                                        <Button
                                            variant="outline"
                                            className="bg-basewhite shadow-shadow-xs flex w-[181px] items-center justify-center gap-2 overflow-hidden rounded-lg border border-solid border-[#cfd4dc] px-[18px] py-2.5"
                                        >
                                            <span className="font-text-md-semibold w-fit whitespace-nowrap text-gray-700">
                                                Generate link
                                            </span>
                                        </Button>

                                        <div className="flex flex-col items-start gap-2 md:w-[531px]">
                                            <div className="flex w-full flex-col items-start gap-1.5">
                                                <div className="bg-basewhite shadow-shadow-xs flex w-full items-center gap-2 self-stretch overflow-hidden rounded-lg border border-solid border-[#cfd4dc] px-3.5 py-2.5">
                                                    <div className="flex flex-1 grow items-center gap-2">
                                                        <a
                                                            href={generatedLink}
                                                            className="w-fit text-sm font-normal leading-[14px] tracking-[0] text-[#0270bd]"
                                                        >
                                                            <span className="font-text-sm-regular underline">
                                                                {generatedLink}
                                                            </span>
                                                        </a>
                                                    </div>

                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-5 w-5 p-0"
                                                    >
                                                        <CopyIcon className="h-5 w-5" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                        <div className="mt-5 w-full max-w-4xl overflow-hidden rounded-lg border border-solid border-[#cccccc]">
                            <Card className="flex h-auto w-full max-w-4xl flex-col items-center gap-2.5 overflow-hidden rounded-lg border-none bg-white px-2 pb-8 pt-0 md:px-16">
                                <CardContent className="flex w-full flex-col pt-2.5">
                                    <div className="flex w-full flex-col items-center gap-[9px] self-stretch">
                                        <div className="flex w-full flex-col items-center self-stretch p-2.5">
                                            <div className="flex w-full max-w-2xl flex-1 grow flex-col items-start">
                                                <h2 className="self-stretch text-center text-xl font-semibold leading-8 tracking-[0] text-gray-900">
                                                    Enter Witness Details
                                                </h2>
                                            </div>

                                            <p className="mt-1 flex-1 self-stretch text-center text-[15px] font-normal leading-7 tracking-[0] text-[#475466]">
                                                This contract requires a witness
                                                to review and sign before final
                                                submission. A senior
                                                representative authorized to
                                                sign on behalf of your facility
                                                (e.g., Director, CEO, or Medical
                                                Superintendent).
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mx-auto mt-3 flex w-full max-w-lg flex-col items-center justify-center space-y-3 px-2.5 py-0">
                                        {formFields.map((field) => (
                                            <div
                                                key={field.id}
                                                className="w-full"
                                            >
                                                <div className="w-full space-y-1.5">
                                                    <Input
                                                        label={field?.label}
                                                        className="w-full"
                                                        id={field.id}
                                                        placeholder={
                                                            field.placeholder
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex w-full flex-col-reverse items-start gap-4 pb-0 pr-8 pt-5 md:flex-row md:pl-[31px]">
                                        <Button
                                            variant="outline"
                                            className="bg-basewhite shadow-shadow-xs flex items-center justify-center gap-2 overflow-hidden rounded-lg border border-solid border-[#cfd4dc] px-[18px] py-2.5 md:w-[181px]"
                                        >
                                            <span className="font-text-md-semibold w-fit whitespace-nowrap text-gray-700">
                                                Generate link
                                            </span>
                                        </Button>

                                        <div className="flex flex-col items-start gap-2 md:w-full">
                                            <div className="flex w-full flex-col items-start gap-1.5 self-stretch">
                                                <div className="bg-basewhite shadow-shadow-xs flex w-full items-center gap-2 overflow-hidden rounded-lg border border-solid border-[#cfd4dc] px-3.5 py-2.5">
                                                    <div className="flex flex-1 grow flex-wrap items-center gap-2">
                                                        <a
                                                            href={generatedLink}
                                                            className="tracking-0 w-fit whitespace-normal text-sm font-normal leading-4 text-[#0270bd]"
                                                        >
                                                            <span className="font-text-sm-regular underline">
                                                                {generatedLink}
                                                            </span>
                                                        </a>
                                                    </div>

                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-5 w-5 p-0"
                                                    >
                                                        <CopyIcon className="h-5 w-5" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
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
                                        .services,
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
                                        .summary,
                                )
                            }
                            className="ml-0 w-full bg-slate-500 md:ml-5 lg:w-1/4"
                        >
                            Proceed
                        </Button>
                    </div>
                </div>
            </div>
            <BankModal
                title={'Add Bank'}
                open={showAdd}
                onOpenChange={setShowAdd}
                setDelete={() => {}}
            />
        </>
    );
}
