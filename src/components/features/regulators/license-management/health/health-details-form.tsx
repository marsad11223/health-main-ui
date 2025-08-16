// components/FacilityLicenseForm.tsx
'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import Loader from '@/components/ui/loader';
import { Textarea } from '@/components/ui/textarea';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import {
    useCreateHealthFacilityMutation,
    useUpdateHealthProfessionalsMutation,
} from '@/store/api-slices/regulators/license/health-api';
import { toast } from 'sonner';
import {
    HealthFacilityLicenseFormSchema,
    healthFacilityLicenseFormSchema,
} from '@/lib/constants/schema';

export function FacilityLicenseForm({ data }: any) {
    // TODO: Fix type
    const router = useRouter();

    const [createHealthFacilityMutation, { isLoading: isCreating }] =
        useCreateHealthFacilityMutation();

    const [updateHealthProfessionals, { isLoading: isUpdating }] =
        useUpdateHealthProfessionalsMutation();

    const form = useForm<HealthFacilityLicenseFormSchema>({
        resolver: zodResolver(healthFacilityLicenseFormSchema),
        defaultValues: {
            facilityName: '',
            facilityAddress: '',
            facilityType: '',
            facilityClassification: '',
            phoneNumber: '',
            email: '',
            website: '',
            owner: '',
            category: '',
            registrationNumber: '',
            licenseNumber: '',
            licenseFee: 0,
            licenseType: '',
            expiryDate: new Date(),
            issueDate: new Date(),
        },
    });

    async function onSubmit(formData: HealthFacilityLicenseFormSchema) {
        if (!data) {
            const res = await createHealthFacilityMutation(formData).unwrap();

            if (res?.success) {
                toast.success('Facility License created successfully!');
            }
        } else {
            const res = await updateHealthProfessionals(formData).unwrap();

            if (res?.success) {
                toast.success('Facility License updated successfully!');
            }
        }
    }

    useEffect(() => {
        // Set default values if data is provided
        if (data) {
            form.reset({
                facilityName: data.facilityName,
                facilityAddress: data.facilityAddress,
                facilityType: data.facilityType,
                facilityClassification: data.facilityClassification,
                phoneNumber: data.phoneNumber,
                email: data.email,
                website: data.website,
                owner: data.owner,
                category: data.category,
                registrationNumber: data.registrationNumber,
                licenseNumber: data.licenseNumber,
                licenseFee: data.licenseFee,
                licenseType: data.licenseType,
                expiryDate: new Date(data.expiryDate),
                issueDate: new Date(data.issueDate),
            });
        }
    }, [data, form]);

    return (
        <div className="mx-auto w-full">
            <Form {...form}>
                <form
                    className="space-y-4"
                    onSubmit={form.handleSubmit(onSubmit)}
                >
                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Facility Details
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                See all the facility&lsquo;s details below
                            </span>
                        </div>
                        <div className="c grid grid-cols-1 gap-4 md:grid-cols-2">
                            {/* Facility Name */}
                            <FormField
                                control={form.control}
                                name="facilityName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Name
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Makueni Health Centre"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Facility Address */}
                            <FormField
                                control={form.control}
                                name="facilityAddress"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Address
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Makueni, Makindu"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="mb-2 grid grid-cols-1 gap-4 md:grid-cols-2">
                            {/* Facility Type */}
                            <FormField
                                control={form.control}
                                name="facilityType"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Facility Type
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Makueni, Makindu"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Phone Number */}
                            <FormField
                                control={form.control}
                                name="phoneNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Phone Number
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="0712345678"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="mb-2 grid grid-cols-1 gap-4 md:grid-cols-2">
                            {/* Facility Classification */}
                            <FormField
                                control={form.control}
                                name="facilityClassification"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Facility Classification
                                        </FormLabel>
                                        <FormControl>
                                            <Input placeholder="" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Email */}
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Email
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="mhc@gmail.com"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="mb-2 grid grid-cols-1 gap-4 md:grid-cols-2">
                            {/* Owner */}
                            <FormField
                                control={form.control}
                                name="owner"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Owner
                                        </FormLabel>
                                        <FormControl>
                                            <Input placeholder="" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Website */}
                            <FormField
                                control={form.control}
                                name="website"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Website
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="www.mhc.com"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="mb-2 grid grid-cols-1 gap-4 md:grid-cols-2">
                            {/* Category */}
                            <FormField
                                control={form.control}
                                name="category"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Category
                                        </FormLabel>
                                        <FormControl>
                                            <Input placeholder="" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Registration Number */}
                            <FormField
                                control={form.control}
                                name="registrationNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Registration Number
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="P14/1283/001"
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
                                License Details
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                See all the licensee&lsquo;s details below
                            </span>
                        </div>

                        <div className="mb-2 grid grid-cols-1 gap-4 md:grid-cols-2">
                            {/* License Number */}
                            <FormField
                                control={form.control}
                                name="licenseNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            License Number
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="LN12345"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* License Fee */}
                            <FormField
                                control={form.control}
                                name="licenseFee"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            License Fee Paid (KES)
                                        </FormLabel>
                                        <FormControl>
                                            <Input type="number" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="mb-2 grid grid-cols-1 gap-4 md:grid-cols-2">
                            {/* License Type */}
                            <FormField
                                control={form.control}
                                name="licenseType"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            License Type
                                        </FormLabel>
                                        <FormControl>
                                            <Input placeholder="" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Expiry Date */}
                            <FormField
                                control={form.control}
                                name="expiryDate"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col">
                                        <FormLabel className="text-gray-500">
                                            Expiry Date
                                        </FormLabel>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <FormControl>
                                                    <Button
                                                        variant={'outline'}
                                                        className={cn(
                                                            'w-full pl-3 text-left font-normal',
                                                            !field.value &&
                                                                'text-muted-foreground',
                                                        )}
                                                    >
                                                        {field.value ? (
                                                            format(
                                                                field.value,
                                                                'PPP',
                                                            )
                                                        ) : (
                                                            <span>
                                                                Pick a date
                                                            </span>
                                                        )}
                                                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                    </Button>
                                                </FormControl>
                                            </PopoverTrigger>
                                            <PopoverContent
                                                className="w-[20rem] p-0"
                                                align="start"
                                            >
                                                <div className="w-[20rem]">
                                                    <Calendar
                                                        className="w-full max-w-[20rem]" // Ensures it stays within 20rem
                                                        mode="single"
                                                        selected={field.value}
                                                        onSelect={
                                                            field.onChange
                                                        }
                                                        initialFocus
                                                    />
                                                </div>
                                            </PopoverContent>
                                        </Popover>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="mb-2 grid w-2/4 grid-cols-1 gap-4">
                            {/* Date of Issuance */}
                            <FormField
                                control={form.control}
                                name="issueDate"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col">
                                        <FormLabel className="text-gray-500">
                                            Date of Issuance
                                        </FormLabel>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <FormControl>
                                                    <Button
                                                        variant={'outline'}
                                                        className={cn(
                                                            'w-full pl-3 text-left font-normal',
                                                            !field.value &&
                                                                'text-muted-foreground',
                                                        )}
                                                    >
                                                        {field.value ? (
                                                            format(
                                                                field.value,
                                                                'PPP',
                                                            )
                                                        ) : (
                                                            <span>
                                                                Pick a date
                                                            </span>
                                                        )}
                                                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                    </Button>
                                                </FormControl>
                                            </PopoverTrigger>
                                            <PopoverContent
                                                className="w-auto p-0"
                                                align="start"
                                            >
                                                <Calendar
                                                    mode="single"
                                                    selected={field.value}
                                                    onSelect={field.onChange}
                                                    initialFocus
                                                />
                                            </PopoverContent>
                                        </Popover>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Document File Upload */}
                            <div className="flex w-full flex-col md:flex-row">
                                <div className="w-full md:pr-4">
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
                                    {isCreating || isUpdating ? (
                                        <Loader visible />
                                    ) : (
                                        'Submit'
                                    )}
                                </Button>
                            </div>
                        </div>
                    </div>
                </form>
            </Form>
        </div>
    );
}
