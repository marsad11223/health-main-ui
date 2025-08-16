'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Loader from '@/components/ui/loader';
import { useGetPreAuthInsurancesQuery } from '@/store/api-slices/facility-owner/health/insurance-api';
import { PreAuthInsurance } from '@/types/types';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';

export default function InsurancePreAuthForm() {
    const router = useRouter();
    const { data, isLoading } = useGetPreAuthInsurancesQuery({
        insuranceType: 'preAuth',
    });

    // TODO: Need to improve this
    // It should have a separate API to fetch single pre-auth data
    const preAuthData = data?.data?.[0] as PreAuthInsurance;
    const formConfig = useMemo(
        () => ({
            practitioner: [
                {
                    label: 'Name',
                    name: 'name',
                    value: preAuthData?.practitioner.name,
                },
                {
                    label: 'Qualification',
                    name: 'qualification',
                    value: preAuthData?.practitioner.qualification,
                },
                {
                    label: 'Practitioner ID',
                    name: 'id',
                    value: preAuthData?.practitioner.id,
                },
                {
                    label: 'National ID',
                    name: 'nationalId',
                    value: preAuthData?.practitioner.nationalId,
                },
                {
                    label: 'Registration Number',
                    name: 'registrationNumber',
                    value: preAuthData?.practitioner.registrationNumber,
                },
                {
                    label: 'Gender',
                    name: 'gender',
                    value: preAuthData?.practitioner.gender,
                },
                {
                    label: 'Phone',
                    name: 'phone',
                    value: preAuthData?.practitioner.phoneNumber,
                },
                {
                    label: 'Email',
                    name: 'email',
                    value: preAuthData?.practitioner.email,
                },
                {
                    label: 'Postal Address',
                    name: 'postalAddress',
                    value: preAuthData?.practitioner.postalAddress,
                },
                {
                    label: 'City/Town',
                    name: 'city',
                    value: preAuthData?.practitioner.city,
                },
            ],
            provider: [
                {
                    label: 'Facility Name',
                    name: 'name',
                    value: preAuthData?.provider.name,
                },
                {
                    label: 'Facility ID',
                    name: 'id',
                    value: preAuthData?.provider.id,
                },
                {
                    label: 'License',
                    name: 'providerLicense',
                    value: preAuthData?.provider.license,
                },
                {
                    label: 'Provider ID (SLADE Code)',
                    name: 'sladeCode',
                    value: preAuthData?.provider.sladeCode,
                },
                {
                    label: 'Facility Type',
                    name: 'providerType',
                    value: preAuthData?.provider.providerType,
                },
            ],
            patient: [
                {
                    label: 'Name',
                    name: 'name',
                    value: preAuthData?.patient.name,
                },
                {
                    label: 'Patient ID',
                    name: 'id',
                    value: preAuthData?.patient.id,
                },
                {
                    label: 'Gender',
                    name: 'gender',
                    value: preAuthData?.patient.gender,
                },
                {
                    label: 'Date of Birth',
                    name: 'dob',
                    value: preAuthData?.patient.dob,
                },
                {
                    label: 'National ID',
                    name: 'nationalId',
                    value: preAuthData?.patient.nationalId,
                },
                {
                    label: 'Phone Number',
                    name: 'phoneNumber',
                    value: preAuthData?.patient.phoneNumber,
                },
                {
                    label: 'Email',
                    name: 'email',
                    value: preAuthData?.patient.email,
                },
            ],
            claim: [
                {
                    label: 'Claim ID',
                    name: 'claimId',
                    value: preAuthData?.claim.id,
                },
                {
                    label: 'Created At',
                    name: 'createdAt',
                    value: preAuthData?.claim.createdAt,
                },
                {
                    label: 'Total Cost',
                    name: 'totalCost',
                    value: preAuthData?.claim.totalCost,
                },
                {
                    label: 'Pre Authentication Token',
                    name: 'preAuthToken',
                    value: preAuthData?.claim.preAuthToken,
                },
                {
                    label: 'Provider Reference',
                    name: 'providerRef',
                    value: preAuthData?.claim.providerRef,
                },
                {
                    label: 'Patient Reference',
                    name: 'patientRef',
                    value: preAuthData?.claim.patientRef,
                },
                {
                    label: 'Claim Type',
                    name: 'claimType',
                    value: preAuthData?.claim.claimType,
                },
                {
                    label: 'Claim Sub Type',
                    name: 'claimSubType',
                    value: preAuthData?.claim.claimSubType,
                },
                {
                    label: 'Diagnosis',
                    name: 'diagnosis',
                    value: preAuthData?.claim.diagnosis,
                },
                {
                    label: 'Clinical Indication',
                    name: 'clinicalIndication',
                    value: preAuthData?.claim.clinicalIndication,
                },
                {
                    label: 'Coverage Reference',
                    name: 'coverageRef',
                    value: preAuthData?.claim.coverageRef,
                },
                {
                    label: 'Focal',
                    name: 'focal',
                    value: preAuthData?.claim.focal ? 'True' : 'False',
                },
                {
                    label: 'Priority',
                    name: 'priority',
                    value: preAuthData?.claim.priority,
                },
                {
                    label: 'Billable Period Start',
                    name: 'billablePeriodStart',
                    value: preAuthData?.claim.billablePeriod.start,
                },
                {
                    label: 'Billable Period End',
                    name: 'billablePeriodEnd',
                    value: preAuthData?.claim.billablePeriod.end,
                },
            ],
            procedure: [
                {
                    label: 'Service Period',
                    name: 'servicePeriod',
                    value: preAuthData?.procedure.servicePeriod,
                },
                {
                    label: 'Code',
                    name: 'code',
                    value: preAuthData?.procedure.code,
                },
                {
                    label: 'Quantity',
                    name: 'quantity',
                    value: preAuthData?.procedure.quantity,
                },
                {
                    label: 'Unit Price',
                    name: 'unitPrice',
                    value: preAuthData?.procedure.unitPrice,
                },
                {
                    label: 'Total Cost',
                    name: 'totalCost',
                    value: preAuthData?.procedure.totalCost,
                },
                {
                    label: 'Service Date',
                    name: 'serviceDate',
                    value: preAuthData?.procedure.serviceDate,
                },
            ],
            attachment: [
                {
                    label: 'Attachment Name',
                    name: 'attachmentName',
                    value: preAuthData?.attachment.name,
                },
                {
                    label: 'Attachment Type',
                    name: 'attachmentType',
                    value: preAuthData?.attachment.type,
                },
                {
                    label: 'Attachment Size',
                    name: 'attachmentSize',
                    value: preAuthData?.attachment.size,
                },
                {
                    label: 'Attachment URL',
                    name: 'attachmentUrl',
                    value: preAuthData?.attachment.url,
                },
            ],
        }),
        [preAuthData],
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
                    {formConfig.practitioner.map((item) => (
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
                    {formConfig.provider.map((item) => (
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
                    {formConfig.procedure.map((item) => (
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

                {/* Form */}
                <div className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2">
                    {formConfig.attachment.map((item) => (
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
                <div className="flex justify-end">
                    <Button className="px-16" onClick={() => router.back()}>
                        Back
                    </Button>
                </div>
            </div>
        </>
    );
}
