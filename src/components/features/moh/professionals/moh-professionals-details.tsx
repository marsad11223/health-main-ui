'use client';
import React, { useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    EmployeeDetailsSchema,
    employeeDetailsSchema,
} from '@/lib/constants/schema';
import { PhoneCell, MailIcon } from '@/assets/svgs';
import { Input } from '@/components/ui/input';
import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormMessage,
} from '@/components/ui/form';
import { useGetProfessionalDetailsQuery } from '@/store/api-slices/moh/professionals/professional-api';
import Loader from '@/components/ui/loader';
import { StatusBadge } from '@/components/common/status-badge';
// useGetFacilityEmployeeDetailsQuery
export default function MOHProfessionalDetailsForm({
    professionalId,
}: {
    professionalId: string;
}) {
    const router = useRouter();
    const {
        data,
        isLoading: isLoadingDetails,
        isFetching,
    } = useGetProfessionalDetailsQuery({
        idNumber: professionalId ? professionalId : '',
    });

    const defaultValues = useMemo(
        () => ({
            name: data?.data?.name ?? '',
            phoneNumber: data?.data?.phoneNumber ?? '',
            emailAddress: data?.data?.emailAddress ?? '',
            address: data?.data?.address ?? '',
            idNumber: data?.data?.idNumber ?? '',
            countryofResidence: data?.data?.countryofResidence ?? '',
            nationality: data?.data?.nationality ?? '',
            county: data?.data?.county ?? '',
            categoryOfPractice: data?.data?.categoryOfPractice ?? '',
            instituteOfGraduation: data?.data?.instituteOfGraduation ?? '',
            degree: data?.data?.degree ?? '',
            placeOfPractice: data?.data?.placeOfPractice ?? '',
            license: data?.data?.license ?? '',
            licenseFeesPaid: data?.data?.licenseFeesPaid ?? '',
            licenseType: data?.data?.licenseType ?? '',
            expiryDate: data?.data?.expiryDate ?? '',
            dateOfIssuance: data?.data?.dateOfIssuance ?? '',
            comment: data?.data?.comment ?? '',
        }),
        [data],
    );

    const form = useForm<EmployeeDetailsSchema>({
        resolver: zodResolver(employeeDetailsSchema),
        defaultValues,
    });

    useEffect(() => {
        if (data) {
            form.reset(defaultValues);
        }
    }, [data, form, defaultValues]);

    if (isLoadingDetails || isFetching || !data) {
        return <Loader visible />;
    }

    return (
        <Form {...form}>
            <form className="w-full">
                <div className="space-y-4 rounded-xl bg-white p-6">
                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-4 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Personal Details
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                See all the licensee’s personal details below
                            </span>
                        </div>
                        <div className="space-y-2">
                            <div className="flex w-full flex-col gap-2 md:flex-row">
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem className="w-full md:pr-4">
                                            <FormLabel>Full Name</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter your full name"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="address"
                                    render={({ field }) => (
                                        <FormItem className="w-full md:pr-4">
                                            <FormLabel>Address</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter Address"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="flex w-full flex-col gap-2 md:flex-row">
                                <FormField
                                    control={form.control}
                                    name="emailAddress"
                                    render={({ field }) => (
                                        <FormItem className="w-full md:pr-4">
                                            <FormLabel>Email Address</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter your email address"
                                                    startIcon={MailIcon}
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="phoneNumber"
                                    render={({ field }) => (
                                        <FormItem className="w-full md:pr-4">
                                            <FormLabel>Phone Number</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter your phone number"
                                                    startIcon={PhoneCell}
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-4 flex flex-col">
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
                                {/* ID Number */}
                                <div className="w-full md:pr-4">
                                    <FormField
                                        control={form.control}
                                        name="idNumber"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>ID No</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter your ID number"
                                                        type="text"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                {/* Country of Residence */}
                                <div className="w-full md:pr-4">
                                    <FormField
                                        control={form.control}
                                        name="countryofResidence"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Country of Residence
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter Country of Residence"
                                                        type="text"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>

                            <div className="flex w-full flex-col gap-2 md:flex-row">
                                {/* Nationality */}
                                <div className="w-full md:pr-4">
                                    <FormField
                                        control={form.control}
                                        name="nationality"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Nationality
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter your Nationality"
                                                        type="text"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                {/* County */}
                                <div className="w-full md:pr-4">
                                    <FormField
                                        control={form.control}
                                        name="county"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>County</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter your County"
                                                        type="text"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-4 flex flex-col">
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
                                {/* Category of Practice */}
                                <div className="w-full md:pr-4">
                                    <FormField
                                        control={form.control}
                                        name="categoryOfPractice"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Category of Practice
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter your Category of Practice"
                                                        type="text"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                {/* Institute of Graduation */}
                                <div className="w-full md:pr-4">
                                    <FormField
                                        control={form.control}
                                        name="instituteOfGraduation"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Institute of Graduation
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter Institute of Graduation"
                                                        type="text"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>

                            <div className="flex w-full flex-col gap-2 md:flex-row">
                                {/* Degree */}
                                <div className="w-full md:pr-4">
                                    <FormField
                                        control={form.control}
                                        name="degree"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Degree</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter your Degree"
                                                        type="text"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                {/* Place of Practice */}
                                <div className="w-full md:pr-4">
                                    <FormField
                                        control={form.control}
                                        name="placeOfPractice"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Place of Practice
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter your Place of Practice"
                                                        type="text"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-4 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                License Details
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                See all the License details below
                            </span>
                        </div>

                        <div className="space-y-3 rounded-xl">
                            <div className="flex w-full flex-col gap-2 md:flex-row">
                                {/* License */}
                                <div className="w-full md:pr-4">
                                    <FormField
                                        control={form.control}
                                        name="license"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>License</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter your License"
                                                        type="text"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                {/* License Fees Paid */}
                                <div className="w-full md:pr-4">
                                    <FormField
                                        control={form.control}
                                        name="licenseFeesPaid"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    License Fees Paid
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter License Fees Paid"
                                                        type="text"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>

                            <div className="flex w-full flex-col gap-2 md:flex-row">
                                {/* License Type */}
                                <div className="w-full md:w-1/2 md:pr-4">
                                    <FormField
                                        control={form.control}
                                        name="licenseType"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    License Type
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter your License Type"
                                                        type="text"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                {/* Expiry Date */}
                                <div className="flex w-full items-end md:w-1/2 md:pr-4">
                                    <FormField
                                        control={form.control}
                                        name="expiryDate"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Expiry Date
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter Expiry Date"
                                                        type="date"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    {/* Days Left */}
                                    <div className="flex w-full flex-row justify-between md:w-1/2 md:justify-normal md:pr-4">
                                        <div className="h-full w-full md:w-1/2">
                                            <div className="flex w-full flex-col items-center justify-end space-y-2 text-left">
                                                <span className="ml-0 inline pl-0 text-left text-[16px] font-normal leading-[20px] text-[#344054]">
                                                    Days Left
                                                </span>
                                                <StatusBadge>
                                                    <div className="size-1.5 rounded-xl bg-[currentColor]"></div>
                                                    5 Days
                                                </StatusBadge>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex w-full flex-col md:flex-row">
                                {/* Date of Issuance */}
                                <div className="w-full md:w-1/2 md:pr-4">
                                    <FormField
                                        control={form.control}
                                        name="dateOfIssuance"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Date of Issuance
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter Date of Issuance"
                                                        type="date"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>

                            {/* Accompanying Documentation */}
                            <div className="flex w-full flex-col md:flex-row">
                                <div className="w-full md:w-1/2 md:pr-4">
                                    <span className="text-left text-[14px] font-normal leading-[20px] text-[#344054]">
                                        Accompanying Documentation
                                    </span>
                                    <br />
                                    <div className="mt-1 max-w-lg rounded-lg border border-[#EAECF0] bg-white p-8">
                                        Felix Omondi License.pdf
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-4 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Facilities assigned
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                See all facilities assigned below
                            </span>
                        </div>
                        <div className="font-sm rounded-xl border px-4 py-2">
                            <ul>
                                <li>Makueni Health Centre</li>
                                <li>Shalom Healthcare Centre</li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-4 flex justify-end">
                        <Button type="submit" onClick={() => router.back()}>
                            Back
                        </Button>
                    </div>
                </div>
            </form>
        </Form>
    );
}
