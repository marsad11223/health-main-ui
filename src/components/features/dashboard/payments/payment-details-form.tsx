'use client';

import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Input from '@/components/ui/form-input-component';
import { useRouter } from 'next/navigation';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    PaymentDetailsSchema,
    paymentDetailsSchema,
} from '@/lib/constants/schema';
import { PhoneCell } from '@/assets/svgs';
import { useGetFacilityOwnersPaymentsDetailsQuery } from '@/store/api-slices/facility-owner/payments-api';
import { useParams } from 'next/navigation';
import Loader from '@/components/ui/loader';

export default function EmployeeDetailsForm() {
    const router = useRouter();
    const params = useParams();
    const idNumber = params.idNumber;

    const {
        data: employeeDetails,
        isLoading: isLoadingDetails,
        isFetching,
    } = useGetFacilityOwnersPaymentsDetailsQuery({
        idNumber: String(idNumber) || '10000000',
    });

    const form = useForm<PaymentDetailsSchema>({
        resolver: zodResolver(paymentDetailsSchema),
        defaultValues: {
            name: '',
            facilityLevel: '',
            facilityCode: '',
            providerLicense: '',
            type: '',
            beneficiary: '',
            patientName: '',
            gender: '',
            birthDate: '',
            shaNumber: '',
            phone: '',
            nationalId: '',
            paymentId: '',
            invoiceNumber: '',
            amount: '',
            paymentMethod: '',
            paymentDate: '',
        },
    });

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = form;

    useEffect(() => {
        if (idNumber && idNumber !== 'new' && employeeDetails?.data) {
            const data = employeeDetails.data;
            Object.keys(data).forEach((key: any) => {
                if (data[key] !== undefined) {
                    setValue(key, data[key]);
                }
            });
        }
    }, [idNumber, employeeDetails, setValue]);

    const submit: SubmitHandler<PaymentDetailsSchema> = async (data: any) => {
        console.log('data:', data);
        router.back();
    };

    return (
        <>
            <form className="w-full" onSubmit={handleSubmit(submit)}>
                <div className="space-y-6">
                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <Loader
                            variant={'bounce'}
                            visible={isLoadingDetails || isFetching}
                        />
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Provider details
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                See all the facility&lsquo;s details below
                            </span>
                        </div>
                        <div className="space-y-3">
                            <div className="flex w-full flex-col md:flex-row">
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="name"
                                        label="Full Name"
                                        placeholder="Enter your full name"
                                        type={'text'}
                                        error={errors.name?.message}
                                        {...register('name', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="facilityLevel"
                                        label="Facility Level"
                                        placeholder="Enter Facility Level"
                                        type={'text'}
                                        error={errors.facilityLevel?.message}
                                        {...register('facilityLevel', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                            </div>
                            <div className="flex w-full flex-col md:flex-row">
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="facilityCode"
                                        label="Facility Code"
                                        placeholder="Enter your Facility Code"
                                        type={'text'}
                                        error={errors.facilityCode?.message}
                                        {...register('facilityCode', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="providerLicense"
                                        label="Provider License"
                                        placeholder="Enter your Provider License"
                                        type={'text'}
                                        error={errors.providerLicense?.message}
                                        {...register('providerLicense', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                            </div>
                            <div className="flex w-full flex-col md:flex-row">
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="type"
                                        label="Type"
                                        placeholder="Enter your Type"
                                        type={'text'}
                                        error={errors.type?.message}
                                        {...register('type', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="beneficiary"
                                        label="Beneficiary"
                                        placeholder="Enter your Beneficiary"
                                        type={'text'}
                                        error={errors.beneficiary?.message}
                                        {...register('beneficiary', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Patient details
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                See all the Patient&lsquo;s details below
                            </span>
                        </div>
                        <div className="space-y-3 rounded-xl">
                            <div className="flex w-full flex-col md:flex-row">
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="patientName"
                                        label="Name"
                                        placeholder="Enter your Patient Name"
                                        type={'text'}
                                        error={errors.patientName?.message}
                                        {...register('patientName', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="gender"
                                        label="Gender"
                                        placeholder="Enter Gender"
                                        type={'text'}
                                        error={errors.gender?.message}
                                        {...register('gender', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                            </div>
                            <div className="flex w-full flex-col md:flex-row">
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="birthDate"
                                        label="Birth Date"
                                        placeholder="Enter your Birth Date"
                                        type={'date'}
                                        error={errors.birthDate?.message}
                                        {...register('birthDate', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="shaNumber"
                                        label="SHA Number"
                                        placeholder="Enter your SHA Number"
                                        type={'text'}
                                        error={errors.shaNumber?.message}
                                        {...register('shaNumber', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                            </div>
                            <div className="flex w-full flex-col md:flex-row">
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="phone"
                                        label="Phone"
                                        placeholder="Enter your Phone"
                                        type={'text'}
                                        showIcon={true}
                                        icon={<PhoneCell />}
                                        iconPosition="start"
                                        error={errors.phone?.message}
                                        {...register('phone', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="nationalId"
                                        label="National ID"
                                        placeholder="Enter National Id"
                                        type={'text'}
                                        error={errors.nationalId?.message}
                                        {...register('nationalId', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Payment Details
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                See all the Payment details below
                            </span>
                        </div>
                        <div className="space-y-3 rounded-xl">
                            <div className="flex w-full flex-col md:flex-row">
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="paymentId"
                                        label="Payment ID"
                                        placeholder="Enter your Payment ID"
                                        type={'text'}
                                        error={errors.paymentId?.message}
                                        {...register('paymentId', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="invoiceNumber"
                                        label="Invoice Number"
                                        placeholder="Enter your Invoice Number"
                                        type={'text'}
                                        iconPosition="start"
                                        error={errors.invoiceNumber?.message}
                                        {...register('invoiceNumber', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                            </div>
                            <div className="flex w-full flex-col md:flex-row">
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="amount"
                                        label="Amount"
                                        placeholder="Enter your Amount"
                                        type={'text'}
                                        error={errors.amount?.message}
                                        {...register('amount', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="paymentMethod"
                                        label="Payment Method"
                                        placeholder="Enter Payment Method"
                                        type={'text'}
                                        error={errors.paymentMethod?.message}
                                        {...register('paymentMethod', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                            </div>
                            <div className="flex w-full flex-col md:flex-row">
                                <div className="w-full md:w-1/2 md:pr-4">
                                    <Input
                                        id="paymentDate"
                                        label="Payment Date"
                                        placeholder="Enter your Payment Date"
                                        type={'date'}
                                        error={errors.paymentDate?.message}
                                        {...register('paymentDate', {
                                            disabled: true,
                                        })}
                                    />
                                </div>
                                <div className="mt-3 flex w-full flex-row justify-between md:mt-0 md:w-1/2 md:justify-normal md:pr-4">
                                    <div className="mt-auto flex w-1/2 flex-row pr-4 sm:w-4/12 md:w-1/2">
                                        <div className="h-full w-full md:w-1/2">
                                            <div className="flex w-full flex-col items-center justify-end space-y-2 text-left">
                                                <span className="ml-0 inline pl-0 text-left text-[16px] font-normal leading-[20px] text-[#344054]">
                                                    Status
                                                </span>
                                                <div className="ml-3 w-auto rounded-[16px] border border-[#ABEFC6] bg-[#ECFDF3] py-0.5 text-center">
                                                    <div className="flex flex-row items-center space-x-2 px-2">
                                                        <div className="h-[6px] w-[6px] rounded-full bg-[#067647]" />
                                                        <span className="whitespace-nowrap text-[12px] text-[#067647]">
                                                            Successful
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-xl border bg-white px-5 py-3 shadow-custom-sm">
                        <div className="flex justify-end rounded-b-[20px] pt-6">
                            <div className="flex w-full flex-row space-x-2 md:w-2/12">
                                <Button
                                    type="button"
                                    variant={'submit'}
                                    className="w-full"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        router.back();
                                    }}
                                >
                                    Back
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
}
