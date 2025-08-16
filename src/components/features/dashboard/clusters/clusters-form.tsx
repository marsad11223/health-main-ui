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
import { useGetClustersQuery } from '@/store/api-slices/facility-owner/settings-api';

export const clusterSchema = z.object({
    clusterName: z.string().min(1, 'Cluster name is required'),
    subCounty: z.string().min(1, 'Sub County is required'),
});

export default function ClusterForm({
    className = 'mx-auto mt-10 w-1/2 space-y-4 rounded-lg bg-white p-5',
    formId,
    formAction,
}: {
    className?: string;
    formId?: string;
    formAction?: any;
}) {
    const { data } = useGetClustersQuery({
        id: formId || '',
        page: 1,
        limit: 1,
        search: '',
    });
    const form = useForm({
        resolver: zodResolver(clusterSchema),
        defaultValues: {
            clusterName: '',
            subCounty: '',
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
            const cluster: any = data.data;
            form.reset({
                clusterName: cluster?.clusterName || '',
                subCounty: cluster?.subCounty || '',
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
                            name="clusterName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700 dark:text-gray-300">
                                        Bank Name
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter Cluster Name"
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
                            name="subCounty"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700 dark:text-gray-300">
                                        Sub County
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter  Sub County"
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
