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
import { toast } from 'sonner';
import { EmployeeDetails } from '@/types/types';
import { useParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    useCreateHealthProfessionalsMutation,
    useGetHealthProfessionalsDetailsQuery,
    useUpdateHealthProfessionalsMutation,
} from '@/store/api-slices/regulators/license/professional-api';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';

export default function HealthProfessionalsDetailsForm() {
    const router = useRouter();
    const params = useParams();
    const idNumber = params.idNumber;

    const [createEmployee, { isLoading }] =
        useCreateHealthProfessionalsMutation();
    const [updateEmployee] = useUpdateHealthProfessionalsMutation();
    const { data: employeeDetails, isLoading: isLoadingDetails } =
        useGetHealthProfessionalsDetailsQuery({
            idNumber: String(idNumber) || '10000000',
        });

    const form = useForm<EmployeeDetailsSchema>({
        resolver: zodResolver(employeeDetailsSchema),
        defaultValues: {
            name: '',
            phoneNumber: '',
            emailAddress: '',
            address: '',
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

    const { register, setValue } = form;

    useEffect(() => {
        if (idNumber && idNumber !== 'new' && employeeDetails?.data) {
            const data = employeeDetails.data;
            Object.entries(data).forEach(([key, value]) => {
                if (value !== undefined) {
                    setValue(key as keyof EmployeeDetailsSchema, value as any);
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

    if (isLoadingDetails) {
        return <Loader variant={'bounce'} visible={isLoadingDetails} />;
    }

    return (
        <>
            <Form {...form}>
                <form className="w-full" onSubmit={form.handleSubmit(submit)}>
                    <div className="space-y-2">
                        <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                            <div className="mb-8 flex flex-col">
                                <span className="font-inter text-left text-[18px] font-semibold leading-[28px]">
                                    Personal Details
                                </span>
                                <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                    See all the licensee&apos;s personal details
                                    below
                                </span>
                            </div>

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
                                                    placeholder="Enter address"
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
                                                    type="email"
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

                        <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                            <div className="mb-8 flex flex-col">
                                <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                    Identification Details
                                </span>
                                <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                    See all the licensee’s identification
                                    details below
                                </span>
                            </div>

                            <div className="space-y-3 rounded-xl">
                                <div className="flex w-full flex-col gap-2 md:flex-row">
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
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>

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
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>

                                    <div className="w-full md:pr-4">
                                        <FormField
                                            control={form.control}
                                            name="county"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>
                                                        County
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter your County"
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
                            <div className="mb-8 flex flex-col">
                                <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                    Professional Details
                                </span>
                                <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                    See all the licensee’s professional
                                    identification details below
                                </span>
                            </div>

                            <div className="space-y-3 rounded-xl">
                                <div className="flex w-full flex-col gap-2 md:flex-row">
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
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>

                                    <div className="w-full md:pr-4">
                                        <FormField
                                            control={form.control}
                                            name="instituteOfGraduation"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>
                                                        Institute of graduation
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter Institute of graduation"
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
                                    <div className="w-full md:pr-4">
                                        <FormField
                                            control={form.control}
                                            name="degree"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>
                                                        Degree
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter your Degree"
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>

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
                                        <FormField
                                            control={form.control}
                                            name="license"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>
                                                        License
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter your License"
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <div className="w-full md:pr-4">
                                        <FormField
                                            control={form.control}
                                            name="licenseFeesPaid"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>
                                                        License fees paid
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter License fees paid"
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
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <div className="mt-3 flex w-full flex-row justify-between md:mt-0 md:w-1/2 md:justify-normal md:pr-4">
                                        <div className="w-1/2 sm:w-8/12 md:w-1/2">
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
                                                                type="date"
                                                                placeholder="Enter your Expiry date"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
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
                                                            type="date"
                                                            placeholder="Enter your Date of Issuance"
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                </div>

                                <div className="flex w-full flex-col md:flex-row">
                                    <div className="w-full md:w-1/2 md:pr-4">
                                        <span className="text-left text-[14px] font-normal leading-[20px] text-[#344054]">
                                            Accompanying Documentation
                                        </span>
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
                                    lease provide specific details or feedback
                                    on the recent action involving the licensee.
                                    Your comments will help us ensure proper
                                    oversight and adherence to professional
                                    standards
                                </span>
                                <div className="mt-2 w-full">
                                    <Textarea
                                        id="comment"
                                        placeholder="Enter Comment..."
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
                                        {isLoading ? (
                                            <Loader visible />
                                        ) : (
                                            'Submit'
                                        )}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Add your submit and cancel buttons below */}
                </form>
            </Form>
        </>
    );
}
