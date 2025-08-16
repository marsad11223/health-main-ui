'use client';

import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    EmployeeDetailsSchema,
    employeeDetailsSchema,
} from '@/lib/constants/schema';
import { PhoneCell, MailIcon } from '@/assets/svgs';
import { useCreateFacilityEmployeeMutation } from '@/store/api-slices/facility/health/employee-api';
import { toast } from 'sonner';
import { EmployeeDetails } from '@/types/types';
import {
    useGetFacilityEmployeeDetailsQuery,
    useUpdateFacilityEmployeeMutation,
} from '@/store/api-slices/facility/health/employee-api';
import { useParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function EmployeeDetailsForm() {
    const router = useRouter();
    const params = useParams();
    const idNumber = params.idNumber;
    const [createEmployee, { isLoading }] = useCreateFacilityEmployeeMutation();
    const [updateEmployee, { isLoading: isUpdatingEmployee }] =
        useUpdateFacilityEmployeeMutation();
    const {
        data: employeeDetails,
        isLoading: isLoadingDetails,
        isFetching,
    } = useGetFacilityEmployeeDetailsQuery({
        idNumber: String(idNumber) || '10000000',
    });

    const form = useForm<EmployeeDetailsSchema>({
        resolver: zodResolver(employeeDetailsSchema),
        defaultValues: {
            name: '',
            phoneNumber: '',
            emailAddress: '',
            assignedFacility: '',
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
            comment: '',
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

    const submit: SubmitHandler<EmployeeDetailsSchema> = async (
        data: EmployeeDetails,
    ) => {
        try {
            if (idNumber && idNumber !== 'new') {
                const updateResponse = await updateEmployee({
                    Employee: { ...data },
                });
                if (!('error' in updateResponse)) {
                    toast.success('Employee details updated successfully');
                }
            } else {
                const result: any = await createEmployee({
                    Employee: { ...data },
                });
                if (result.data.success) {
                    toast.success('Employee added successfully!');
                }
            }
        } catch (error) {
            console.log('error:', error);
        } finally {
            router.back();
        }
    };

    return (
        <>
            <form className="w-full" onSubmit={handleSubmit(submit)}>
                <div className="space-y-2">
                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <Loader
                            variant={'bounce'}
                            visible={
                                isLoadingDetails ||
                                isFetching ||
                                isUpdatingEmployee
                            }
                        />
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Personal Detailss
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                See all the licensee&lsquo;s personal details
                                below
                            </span>
                        </div>
                        <div className="space-y-2">
                            <div className="flex w-full flex-col gap-2 md:flex-row">
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="name"
                                        label="Full Name"
                                        placeholder="Enter your full name"
                                        type={'text'}
                                        error={errors.name?.message}
                                        {...register('name')}
                                    />
                                </div>
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="assignedFacility"
                                        label="Assigned Facility"
                                        placeholder="Enter Assigned Facility"
                                        type={'text'}
                                        error={errors.assignedFacility?.message}
                                        {...register('assignedFacility')}
                                    />
                                </div>
                            </div>
                            <div className="flex w-full flex-col gap-2 md:flex-row">
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="emailAddress"
                                        label="Email address"
                                        placeholder="Enter your email address"
                                        type={'email'}
                                        startIcon={MailIcon}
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
                                        startIcon={PhoneCell}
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
                        <div className="space-y-3 rounded-xl">
                            <div className="flex w-full flex-col gap-2 md:flex-row">
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="idNumber"
                                        label="ID No"
                                        placeholder="Enter your ID number"
                                        type={'text'}
                                        error={errors.idNumber?.message}
                                        {...register('idNumber')}
                                    />
                                </div>
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="countryofResidence"
                                        label="Country of Residence"
                                        placeholder="Enter Country of Residence"
                                        type={'text'}
                                        error={
                                            errors.countryofResidence?.message
                                        }
                                        {...register('countryofResidence')}
                                    />
                                </div>
                            </div>
                            <div className="flex w-full flex-col gap-2 md:flex-row">
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="nationality"
                                        label="Nationality"
                                        placeholder="Enter your Nationality"
                                        type={'text'}
                                        error={errors.nationality?.message}
                                        {...register('nationality')}
                                    />
                                </div>
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="county"
                                        label="County"
                                        placeholder="Enter your County"
                                        type={'text'}
                                        error={errors.county?.message}
                                        {...register('county')}
                                    />
                                </div>
                            </div>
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
                        <div className="space-y-3 rounded-xl">
                            <div className="flex w-full flex-col gap-2 md:flex-row">
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="categoryOfPractice"
                                        label="Category of Practice"
                                        placeholder="Enter your Category of Practice"
                                        type={'text'}
                                        error={
                                            errors.categoryOfPractice?.message
                                        }
                                        {...register('categoryOfPractice')}
                                    />
                                </div>
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="instituteOfGraduation"
                                        label="Institute of graduation"
                                        placeholder="Enter Institute of graduation"
                                        type={'text'}
                                        error={
                                            errors.instituteOfGraduation
                                                ?.message
                                        }
                                        {...register('instituteOfGraduation')}
                                    />
                                </div>
                            </div>
                            <div className="flex w-full flex-col gap-2 md:flex-row">
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="degree"
                                        label="Degree"
                                        placeholder="Enter your Degree"
                                        type={'text'}
                                        error={errors.degree?.message}
                                        {...register('degree')}
                                    />
                                </div>
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="placeOfPractice"
                                        label="Place of Practice"
                                        placeholder="Enter your Place of Practice"
                                        type={'text'}
                                        error={errors.placeOfPractice?.message}
                                        {...register('placeOfPractice')}
                                    />
                                </div>
                            </div>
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
                        <div className="space-y-3 rounded-xl">
                            <div className="flex w-full flex-col gap-2 md:flex-row">
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="license"
                                        label="License"
                                        placeholder="Enter your License"
                                        type={'text'}
                                        error={errors.license?.message}
                                        {...register('license')}
                                    />
                                </div>
                                <div className="w-full md:pr-4">
                                    <Input
                                        id="licenseFeesPaid"
                                        label="License fees paid"
                                        placeholder="Enter License fees paid"
                                        type={'text'}
                                        error={errors.licenseFeesPaid?.message}
                                        {...register('licenseFeesPaid')}
                                    />
                                </div>
                            </div>
                            <div className="flex w-full flex-col gap-2 md:flex-row">
                                <div className="w-full md:w-1/2 md:pr-4">
                                    <Input
                                        id="licenseType"
                                        label="License Type:"
                                        placeholder="Enter your License Type"
                                        type={'text'}
                                        error={errors.licenseType?.message}
                                        {...register('licenseType')}
                                    />
                                </div>
                                <div className="mt-3 flex w-full flex-row justify-between md:mt-0 md:w-1/2 md:justify-normal md:pr-4">
                                    <div className="w-1/2 sm:w-8/12 md:w-1/2">
                                        <Input
                                            id="expiryDate"
                                            label="Expiry date"
                                            placeholder="Enter your Expiry date"
                                            type={'date'}
                                            error={errors.expiryDate?.message}
                                            {...register('expiryDate')}
                                        />
                                    </div>

                                    <div className="mt-auto flex w-1/2 flex-row pr-4 sm:w-4/12 md:w-1/2">
                                        <div className="h-full w-full md:w-1/2">
                                            <div className="flex w-full flex-col items-center justify-end space-y-2 text-left">
                                                <span className="ml-0 inline pl-0 text-left text-[16px] font-normal leading-[20px] text-[#344054]">
                                                    Days Left
                                                </span>
                                                <div className="ml-3 w-auto rounded-[16px] border border-[#FCCEEE] bg-[#FDF2FA] py-0.5 text-center">
                                                    <div className="flex flex-row items-center space-x-2 px-2">
                                                        <div className="h-[6px] w-[6px] rounded-full bg-[#C11574]" />
                                                        <span className="whitespace-nowrap text-[12px] text-[#C11574]">
                                                            5 Days
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex w-full flex-col md:flex-row">
                                <div className="w-full md:w-1/2 md:pr-4">
                                    <Input
                                        id="dateOfIssuance"
                                        label="Date of Issuance"
                                        placeholder="Enter your Date of Issuance"
                                        type={'date'}
                                        error={errors.dateOfIssuance?.message}
                                        {...register('dateOfIssuance')}
                                    />
                                </div>
                            </div>
                            <div className="flex w-full flex-col md:flex-row">
                                <div className="w-full md:w-1/2 md:pr-4">
                                    <span className="text-left text-[14px] font-normal leading-[20px] text-[#344054]">
                                        Accompanying Documentation
                                    </span>
                                    <br />
                                    <div className="mt-1 max-w-[340px] rounded-lg border border-[#EAECF0] bg-white p-8">
                                        Felix Omondi License.pdf
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border bg-white px-5 py-3 shadow-custom-sm">
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Leave a Comment
                            </span>
                            <span className="font-inter text-left text-[14px] text-sm font-normal leading-5 text-[#475467]">
                                lease provide specific details or feedback on
                                the recent action involving the licensee. Your
                                comments will help us ensure proper oversight
                                and adherence to professional standards
                            </span>
                            <div className="mt-2 w-full">
                                <Textarea
                                    id="comment"
                                    placeholder="Enter Comment..."
                                    // error={errors.comment?.message}
                                    {...register('comment')}
                                />
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <div className="flex w-full flex-row justify-end space-x-2">
                                <Button
                                    variant={'outline'}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        router.back();
                                    }}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" variant={'submit'}>
                                    {isLoading ? <Loader visible /> : 'Submit'}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
}
