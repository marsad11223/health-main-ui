'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useGetPreAuthInsurancesQuery } from '@/store/api-slices/facility-owner/health/insurance-api';
import { ClaimsInsurance } from '@/types/types';
import Loader from '@/components/ui/loader';
import { useRouter } from 'next/navigation';
import React, { useMemo } from 'react';
import { File } from 'lucide-react';

const ClaimsFormSection = () => {
    const router = useRouter();

    const { data, isLoading } = useGetPreAuthInsurancesQuery({
        insuranceType: 'claims',
    });

    const claimsData = data?.data?.[0] as ClaimsInsurance;
    const formConfig = useMemo(
        () => ({
            facility: [
                {
                    label: 'Name',
                    name: 'name',
                    value: claimsData?.facility.name,
                },
                {
                    label: 'Facility Level',
                    name: 'facilityLevel',
                    value: claimsData?.facility.facilityLevel,
                },
                {
                    label: 'Provider License',
                    name: 'providerLicense',
                    value: claimsData?.facility.providerLicense,
                },
                {
                    label: 'Facility Code',
                    name: 'facilityCode',
                    value: claimsData?.facility.facilityCode,
                },
                {
                    label: 'Type',
                    name: 'type',
                    value: claimsData?.facility.type,
                },
                {
                    label: 'Beneficiary',
                    name: 'beneficiary',
                    value: claimsData?.facility.beneficiary,
                },
            ],

            patient: [
                {
                    label: 'Name',
                    name: 'name',
                    value: claimsData?.patient.name,
                },
                {
                    label: 'Gender',
                    name: 'gender',
                    value: claimsData?.patient.gender,
                },
                {
                    label: 'Birth Date',
                    name: 'birthDate',
                    value: claimsData?.patient.birthDate,
                },
                {
                    label: 'SHA Number',
                    name: 'shaNumber',
                    value: claimsData?.patient.shaNumber,
                },
                {
                    label: 'Phone',
                    name: 'phone',
                    value: claimsData?.patient.phone,
                },
                {
                    label: 'National ID',
                    name: 'nationalId',
                    value: claimsData?.patient.nationalId,
                },
            ],

            claim: [
                {
                    label: 'Claim ID',
                    name: 'claimId',
                    value: claimsData?.claim.claimId,
                },
                {
                    label: 'Claim Type',
                    name: 'claimType',
                    value: claimsData?.claim.claimType,
                },
                {
                    label: 'Sub Type',
                    name: 'subType',
                    value: claimsData?.claim.subType,
                },
                {
                    label: 'Priority',
                    name: 'priority',
                    value: claimsData?.claim.priority,
                },
                {
                    label: 'Provider',
                    name: 'provider',
                    value: claimsData?.claim.provider,
                },
                {
                    label: 'Creation Date',
                    name: 'creationDate',
                    value: claimsData?.claim.creationDate,
                },
                {
                    label: 'Status',
                    name: 'status',
                    value: claimsData?.claim.status,
                },
                {
                    label: 'Billable Period From',
                    name: 'billableFrom',
                    value: claimsData?.claim.billableFrom,
                },
                {
                    label: 'Billable Period To',
                    name: 'billableTo',
                    value: claimsData?.claim.billableTo,
                },
                {
                    label: 'Total Amount',
                    name: 'totalAmount',
                    value: claimsData?.claim.totalAmount,
                },
                {
                    label: 'Category',
                    name: 'category',
                    value: claimsData?.claim.category,
                },
                {
                    label: 'Primary Diagnosis',
                    name: 'primaryDiagnosis',
                    value: claimsData?.claim.primaryDiagnosis,
                },
                {
                    label: 'Secondary Diagnosis',
                    name: 'secondaryDiagnosis',
                    value: claimsData?.claim.secondaryDiagnosis,
                },
            ],
            invoice: [
                {
                    label: 'Provider Invoice Number',
                    name: 'providerInvoiceNumber',
                    value: claimsData?.invoice.providerInvoiceNumber,
                },
                {
                    label: 'Invoice Date',
                    name: 'invoiceDate',
                    value: claimsData?.invoice.invoiceDate,
                },
                {
                    label: 'Invoice Amount',
                    name: 'invoiceAmount',
                    value: claimsData?.invoice.invoiceAmount,
                },
                {
                    label: 'Patient Share',
                    name: 'patientShare',
                    value: claimsData?.invoice.patientShare,
                },
                {
                    label: 'Patient Invoice Identifier',
                    name: 'patientInvoiceIdentifier',
                    value: claimsData?.invoice.patientInvoiceIdentifier,
                },
            ],
        }),
        [claimsData],
    );

    if (isLoading) {
        return <Loader visible />;
    }

    return (
        <>
            <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                <div className="flex flex-col">
                    <span className="font-inter decoration-skip-none text-left text-lg font-semibold leading-[28px]">
                        Practitioner Information
                    </span>
                    <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                        See the Practitioner details below
                    </span>
                </div>

                {/* Form */}
                <div className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2">
                    {formConfig.facility.map((item) => (
                        <div
                            key={item.name}
                            className="grid w-full items-center gap-1.5"
                        >
                            <Label htmlFor={item.name}>{item.label}</Label>
                            <Input
                                readOnly
                                name={item.name}
                                value={item.value}
                            />
                        </div>
                    ))}
                </div>
            </div>
            <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                <div className="flex flex-col">
                    <span className="font-inter decoration-skip-none text-left text-lg font-semibold leading-[28px]">
                        Provider/Organization Information
                    </span>
                    <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                        See the Provider details below
                    </span>
                </div>

                {/* Form */}
                <div className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2">
                    {formConfig.patient.map((item) => (
                        <div
                            key={item.name}
                            className="grid w-full items-center gap-1.5"
                        >
                            <Label htmlFor={item.name}>{item.label}</Label>
                            <Input
                                readOnly
                                name={item.name}
                                value={item.value}
                            />
                        </div>
                    ))}
                </div>
            </div>
            <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                <div className="flex flex-col">
                    <span className="font-inter decoration-skip-none text-left text-lg font-semibold leading-[28px]">
                        Patient Information
                    </span>
                    <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                        See the Patient details below
                    </span>
                </div>

                {/* Form */}
                <div className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2">
                    {formConfig.patient.map((item) => (
                        <div
                            key={item.name}
                            className="grid w-full items-center gap-1.5"
                        >
                            <Label htmlFor={item.name}>{item.label}</Label>
                            <Input
                                readOnly
                                name={item.name}
                                value={item.value}
                            />
                        </div>
                    ))}
                </div>
            </div>
            <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                <div className="flex flex-col">
                    <span className="font-inter decoration-skip-none text-left text-lg font-semibold leading-[28px]">
                        Claim Information
                    </span>
                    <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                        See the Claim Information below
                    </span>
                </div>

                {/* Form */}
                <div className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2">
                    {formConfig.claim.map((item) => (
                        <div
                            key={item.name}
                            className="grid w-full items-center gap-1.5"
                        >
                            <Label htmlFor={item.name}>{item.label}</Label>
                            <Input
                                readOnly
                                name={item.name}
                                value={item.value}
                            />
                        </div>
                    ))}
                </div>
            </div>
            <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                <div className="flex flex-col">
                    <span className="font-inter decoration-skip-none text-left text-lg font-semibold leading-[28px]">
                        Procedure Information
                    </span>
                    <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                        See the Procedure Information below
                    </span>
                </div>

                {/* Form */}
                <div className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2">
                    {formConfig.invoice.map((item) => (
                        <div
                            key={item.name}
                            className="grid w-full items-center gap-1.5"
                        >
                            <Label htmlFor={item.name}>{item.label}</Label>
                            <Input
                                readOnly
                                name={item.name}
                                value={item.value}
                            />
                        </div>
                    ))}
                </div>
            </div>
            <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                <div className="flex flex-col">
                    <span className="font-inter decoration-skip-none text-left text-lg font-semibold leading-[28px]">
                        Attachments
                    </span>
                    <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                        See all Supporting Documents below
                    </span>
                </div>
                <div className="w-max">
                    <div className="mt-4 flex items-center justify-start gap-2 rounded-xl border p-4">
                        <File />
                        <p>File.pdf</p>
                    </div>{' '}
                </div>
            </div>
            <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                <div className="flex justify-end">
                    <Button className="px-16" onClick={() => router.back()}>
                        Back
                    </Button>
                </div>
            </div>
        </>
    );
};

export default ClaimsFormSection;
