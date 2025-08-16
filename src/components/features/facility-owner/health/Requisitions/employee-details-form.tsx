'use client';

import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { requisitionSchema, RequisitionSchema } from '@/lib/constants/schema';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useUpdateRequisitionMutation } from '@/store/api-slices/facility-owner/health/requistions-api';
import Loader from '@/components/ui/loader';

export default function FacilityOwnerRequisitionDetailsForm({ data }: any) {
    const router = useRouter();

    const [updateRequisition, { isLoading }] = useUpdateRequisitionMutation();

    const form = useForm<RequisitionSchema>({
        resolver: zodResolver(requisitionSchema),
        defaultValues: {
            requisitionNumber: data?.requisitionNumber || '',
            description: data?.description || '',
            requisitionDate: data?.requisitionDate || '',
            itemName: data?.itemName || '',
            itemDescription: data?.itemDescription || '',
            itemQuantity: data?.itemQuantity || 0,
            comment: data?.comment || '',
        },
    });

    const { handleSubmit } = form;

    // Set form values
    useEffect(() => {
        if (data) {
            form.reset(data);
        }
    }, [data, form]);

    const submit: SubmitHandler<RequisitionSchema> = async (
        data: RequisitionSchema,
    ) => {
        const res = await updateRequisition(data as any).unwrap();

        if (res.success) {
            toast.success(res?.message || 'Employee updated successfully');
        }
    };

    return (
        <Form {...form}>
            <form className="w-full" onSubmit={handleSubmit(submit)}>
                <div className="space-y-6">
                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Requisition Details{' '}
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                See all the licensee&lsquo;s personal details
                                below
                            </span>
                        </div>

                        <div className="space-y-3">
                            <div className="flex w-full flex-col justify-between gap-4 md:flex-row">
                                <FormField
                                    control={form.control}
                                    name="requisitionNumber"
                                    render={({ field }) => (
                                        <FormItem className="w-full md:w-2/4">
                                            <FormLabel className="text-gray-700 dark:text-gray-300">
                                                Requisition Number
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter requisition number"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="requisitionDate"
                                    render={({ field }) => (
                                        <FormItem className="w-full md:w-2/4">
                                            <FormLabel className="text-gray-700 dark:text-gray-300">
                                                Requisition Date
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="date"
                                                    placeholder="Enter requisition date"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>

                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem className="w-full md:w-2/4">
                                    <FormLabel className="text-gray-700 dark:text-gray-300">
                                        Requisition Description
                                    </FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Enter requisition description"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Requisition Details{' '}
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                See all the licensee&lsquo;s personal details
                                below
                            </span>
                        </div>

                        <div className="space-y-3">
                            <div className="flex w-full flex-col justify-between gap-4 md:flex-row">
                                <FormField
                                    control={form.control}
                                    name="itemName"
                                    render={({ field }) => (
                                        <FormItem className="w-full md:w-2/4">
                                            <FormLabel className="text-gray-700 dark:text-gray-300">
                                                Item Name
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter item name"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="itemQuantity"
                                    render={({ field }) => (
                                        <FormItem className="w-full md:w-2/4">
                                            <FormLabel className="text-gray-700 dark:text-gray-300">
                                                Item Quantity
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    placeholder="Enter item quantity"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>

                        <FormField
                            control={form.control}
                            name="itemDescription"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700 dark:text-gray-300">
                                        Item Description
                                    </FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Enter item description"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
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
                                <FormField
                                    control={form.control}
                                    name="comment"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-gray-700 dark:text-gray-300">
                                                Add Comments
                                            </FormLabel>
                                            <FormControl>
                                                <Textarea
                                                    placeholder="Enter comments"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>
                        <div className="flex w-full justify-between gap-3 rounded-b-[20px] border-t border-opacity-0 pt-6 sm:justify-end">
                            <Button
                                variant={'outline'}
                                className="border border-[#4264D0] text-[#4264D0]"
                                onClick={(e) => {
                                    e.preventDefault();
                                    router.back();
                                }}
                                size={'lg'}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant={'submit'}
                                size={'lg'}
                            >
                                {isLoading ? <Loader visible /> : 'Submit'}
                            </Button>
                        </div>
                    </div>
                </div>
            </form>
        </Form>
    );
}
