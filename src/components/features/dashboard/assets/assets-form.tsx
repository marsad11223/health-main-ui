// app/@modal/clusters/add/page.tsx
'use client';
import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import * as z from 'zod';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useGetAssetsQuery } from '@/store/api-slices/facility-owner/settings-api';

export const assetsSchema = z.object({
    category: z.string().min(1, 'Category name is required'),
    description: z.string().min(1, 'Description is required'),
});
export default function AddAssetsForm({
    className = 'mx-auto mt-10 w-1/2 space-y-4 rounded-lg bg-white p-5',
    formId,
    formAction,
}: {
    className?: string;
    formId?: string;
    formAction?: any;
}) {
    const { data } = useGetAssetsQuery({
        id: formId || '',
        page: 1,
        limit: 1,
        search: '',
    });

    const form = useForm({
        resolver: zodResolver(assetsSchema),
        defaultValues: {
            category: '',
            description: '',
        },
    });
    const handleClose = () => {
        formAction();
    };

    const onSubmit = (values: any) => {
        console.log('Form Submitted:', values);
        handleClose();
    };

    useEffect(() => {
        if (data && data.data) {
            const asset: any = data.data;
            form.reset({
                category: asset?.category || '',
                description: asset?.description || '',
            });
        }
    }, [data && data.data, form]);

    return (
        <>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className={className}
                >
                    <div className="mx-2 mb-5 space-y-4">
                        <FormField
                            control={form.control}
                            name="category"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700 dark:text-gray-300">
                                        Category
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter Category Name"
                                            {...field}
                                        />
                                    </FormControl>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Branch Name Field */}
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700 dark:text-gray-300">
                                        Description
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter Description"
                                            {...field}
                                        />
                                    </FormControl>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <Separator />

                    {/* Add Button */}
                    <div className="flex items-center justify-between">
                        <Button
                            variant={'outline'}
                            type="button"
                            size={'sm'}
                            onClick={() => handleClose()}
                        >
                            Cancel
                        </Button>

                        <Button size={'sm'} type="submit">
                            Edit
                        </Button>
                    </div>
                </form>
            </Form>
        </>
    );
}
