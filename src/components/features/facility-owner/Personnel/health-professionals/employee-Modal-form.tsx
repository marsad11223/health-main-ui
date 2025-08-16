'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import Input from '@/components/ui/form-input-component';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    OwnerEmployeeAssetsSchema,
    ownerEmployeeDetailsSchema,
} from '@/lib/constants/schema';
import { PhoneCell, MailIcon, PdfIcon } from '@/assets/svgs';
import { toast } from 'sonner';
import { useCreateFacilityOwnerProfessionalMutation } from '@/store/api-slices/facility-owner/health/employee-api';
import Loader from '@/components/ui/loader';
import { StatusBadge } from '@/components/common/status-badge';
import AddFacility from './add-facility';
import AddRole from './add-role';

export default function EmployeeFacilityOwnerModalForm({
    onOpenChange,
}: {
    onOpenChange: (open: boolean) => void;
}) {
    const [createFacilityOwnerProfessional, { isLoading }] =
        useCreateFacilityOwnerProfessionalMutation();

    const form = useForm<OwnerEmployeeAssetsSchema>({
        resolver: zodResolver(ownerEmployeeDetailsSchema),
        defaultValues: {
            name: '',
            phoneNumber: '',
            emailAddress: '',
            idNumber: '',
            countryofResidence: '',
            nationality: '',
            county: '',
            categoryOfPractice: '',
            instituteOfGraduation: '',
            degree: '',
            placeOfPractice: '',
            license: '',
            licenseFeesPaid: '',
            licenseType: '',
            expiryDate: '',
            dateOfIssuance: '',
            facility: [],
            roles: [],
        },
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = form;

    const submit: SubmitHandler<OwnerEmployeeAssetsSchema> = async (
        data: OwnerEmployeeAssetsSchema,
    ) => {
        const res = await createFacilityOwnerProfessional(data);

        if (res?.data?.success) {
            toast.success(res.data.message);
            onOpenChange(false);
            return;
        }
    };

    return (
        <>
            <form className="w-full" onSubmit={handleSubmit(submit)}>
                <div className="space-y-6">
                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Personal Details
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                See all the licensee&lsquo;s personal details
                                below
                            </span>
                        </div>
                        <div className="space-y-3">
                            <div className="flex w-full flex-col md:flex-row">
                                <div className="w-2/4 md:pr-4">
                                    <Input
                                        id="name"
                                        label="Full Name"
                                        placeholder="Enter your full name"
                                        type={'text'}
                                        error={errors.name?.message}
                                        {...register('name')}
                                    />
                                </div>
                            </div>
                            <div className="flex w-full flex-col md:flex-row">
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="emailAddress"
                                        label="Email address"
                                        placeholder="Enter your email address"
                                        type={'email'}
                                        showIcon={true}
                                        icon={<MailIcon />}
                                        iconPosition="start"
                                        error={errors.emailAddress?.message}
                                        {...register('emailAddress')}
                                    />
                                </div>
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="phoneNumber"
                                        label="Phone Number"
                                        placeholder="Enter your phone number"
                                        type={'text'}
                                        showIcon={true}
                                        icon={<PhoneCell />}
                                        iconPosition="start"
                                        error={errors.phoneNumber?.message}
                                        {...register('phoneNumber')}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Identification Details
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                See all the licensee&lsquo;s identification
                                details below
                            </span>
                        </div>

                        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
                            <Input
                                id="idNumber"
                                label="ID No"
                                placeholder="Enter your ID number"
                                type={'text'}
                                error={errors.idNumber?.message}
                                {...register('idNumber')}
                            />

                            <Input
                                id="countryofResidence"
                                label="Country of Residence"
                                placeholder="Enter Country of Residence"
                                type={'text'}
                                error={errors.countryofResidence?.message}
                                {...register('countryofResidence')}
                            />

                            <Input
                                id="nationality"
                                label="Nationality"
                                placeholder="Enter your Nationality"
                                type={'text'}
                                error={errors.nationality?.message}
                                {...register('nationality')}
                            />

                            <Input
                                id="county"
                                label="County"
                                placeholder="Enter your County"
                                type={'text'}
                                iconPosition="start"
                                error={errors.county?.message}
                                {...register('county')}
                            />
                        </div>
                    </div>
                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Professional Details
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                See all the licensee&lsquo;s professional
                                identification details below
                            </span>
                        </div>

                        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
                            <Input
                                id="categoryOfPractice"
                                label="Category of Practice (Cadre Type)"
                                placeholder="Enter your Category of Practice"
                                type={'text'}
                                error={errors.categoryOfPractice?.message}
                                {...register('categoryOfPractice')}
                            />

                            <Input
                                id="instituteOfGraduation"
                                label="Institute of graduation"
                                placeholder="Enter Institute of graduation"
                                type={'text'}
                                error={errors.instituteOfGraduation?.message}
                                {...register('instituteOfGraduation')}
                            />

                            <Input
                                id="degree"
                                label="Degree"
                                placeholder="Enter your Degree"
                                type={'text'}
                                error={errors.degree?.message}
                                {...register('degree')}
                            />

                            <Input
                                id="placeOfPractice"
                                label="Place of Practice"
                                placeholder="Enter your Place of Practice"
                                type={'text'}
                                iconPosition="start"
                                error={errors.placeOfPractice?.message}
                                {...register('placeOfPractice')}
                            />
                        </div>
                    </div>
                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                License Details
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                See all the License details below
                            </span>
                        </div>
                        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
                            <Input
                                id="license"
                                label="License"
                                placeholder="Enter your License"
                                type={'text'}
                                error={errors.license?.message}
                                {...register('license')}
                            />

                            <Input
                                id="licenseFeesPaid"
                                label="License fees paid"
                                placeholder="Enter License fees paid"
                                type={'text'}
                                error={errors.licenseFeesPaid?.message}
                                {...register('licenseFeesPaid')}
                            />

                            <Input
                                id="licenseType"
                                label="License Type:"
                                placeholder="Enter your License Type"
                                type={'text'}
                                error={errors.licenseType?.message}
                                {...register('licenseType')}
                            />

                            <div className="flex w-full flex-col md:flex-row">
                                <Input
                                    id="expiryDate"
                                    label="Expiry date"
                                    placeholder="Enter your Expiry date"
                                    type={'date'}
                                    error={errors.expiryDate?.message}
                                    {...register('expiryDate')}
                                />

                                <div className="mt-auto flex w-1/2 flex-row pr-4 sm:w-4/12 md:w-1/2">
                                    <div className="h-full w-full md:w-1/2">
                                        <div className="flex w-full flex-col items-center justify-end space-y-2 text-left">
                                            <span className="ml-0 inline pl-0 text-left text-[16px] font-normal leading-[20px] text-[#344054]">
                                                Days Left
                                            </span>
                                            <StatusBadge
                                                variant={'destructive'}
                                            >
                                                5 Days
                                            </StatusBadge>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <Input
                                id="dateOfIssuance"
                                label="Date of Issuance"
                                placeholder="Enter your Date of Issuance"
                                type={'date'}
                                error={errors.dateOfIssuance?.message}
                                {...register('dateOfIssuance')}
                            />
                        </div>
                        <div className="mt-3 flex w-full flex-col md:flex-row">
                            <div className="w-full md:w-1/2 md:pr-4">
                                <span className="text-left text-[14px] font-normal leading-[20px] text-[#344054]">
                                    Accompanying Documentation
                                </span>
                                <br />
                                <div className="mt-1 flex max-w-[340px] items-center gap-2 rounded-lg border border-[#EAECF0] bg-white p-4">
                                    <PdfIcon />
                                    Felix Omondi License.pdf
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Assign Facility logic move to seperate component */}
                    <AddFacility
                        form={form}
                        error={
                            <>
                                {errors?.facility && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.facility.message}
                                    </p>
                                )}
                            </>
                        }
                    />

                    <AddRole
                        form={form}
                        error={
                            errors?.roles && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.roles.message}
                                </p>
                            )
                        }
                    />

                    <div className="w-full py-3">
                        <div className="flex flex-row justify-between space-x-2">
                            <Button
                                size={'lg'}
                                variant={'outline'}
                                className="border border-[#4264D0] text-[#4264D0]"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onOpenChange(false);
                                }}
                            >
                                Cancel
                            </Button>
                            <Button
                                size={'lg'}
                                type="submit"
                                variant={'submit'}
                            >
                                {isLoading ? <Loader visible /> : 'Submit'}
                            </Button>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
}
