'use client';

import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { SupplierRepresentative } from '@/types/types';

const representativeSchema = z.object({
    name: z.string().min(1, 'Representative name is required'),
    position: z.string().min(1, 'Position is required'),
    phoneNumber: z.string().min(1, 'Phone number is required'),
    emailAddress: z
        .string()
        .email('Invalid email address')
        .min(1, 'Email address is required'),
    isPrimary: z.boolean().default(false),
});

type RepresentativeFormValues = z.infer<typeof representativeSchema>;

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    data?: SupplierRepresentative | null;
    isEdit?: boolean;
    onSubmit?: (data: SupplierRepresentative) => void;
};

export function RepresentativesModal({
    open,
    onOpenChange,
    data,
    isEdit,
    onSubmit,
}: Props) {
    const form = useForm<RepresentativeFormValues>({
        resolver: zodResolver(representativeSchema),
        defaultValues: {
            name: '',
            position: '',
            phoneNumber: '',
            emailAddress: '',
            isPrimary: false,
        },
    });

    useEffect(() => {
        if (data) {
            form.reset({
                name: data.name,
                position: data.position,
                phoneNumber: data.phoneNumber,
                emailAddress: data.emailAddress,
                isPrimary: data.isPrimary || false,
            });
        }
    }, [data, form]);

    const handleSubmit = (values: RepresentativeFormValues) => {
        const submitData: SupplierRepresentative = {
            id: data?.id || Date.now().toString(),
            ...values,
        };
        onSubmit?.(submitData);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle>
                        {isEdit ? 'Edit Representative' : 'Add Representative'}
                    </DialogTitle>
                </DialogHeader>

                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(handleSubmit)}
                        className="space-y-4"
                    >
                        <div className="space-y-4">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Name</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter representative name"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="position"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Position</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter position"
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
                                    <FormItem>
                                        <FormLabel>Phone Number</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter phone number"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="emailAddress"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email Address</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter email address"
                                                type="email"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name="isPrimary"
                            render={({ field }) => (
                                <FormItem className="flex items-center gap-2">
                                    <FormControl>
                                        <Switch
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                        />
                                    </FormControl>
                                    <FormLabel className="!mt-0">
                                        Primary Contact
                                    </FormLabel>
                                </FormItem>
                            )}
                        />
                        <div className="flex justify-end gap-3">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => onOpenChange(false)}
                            >
                                Cancel
                            </Button>
                            <Button type="submit">
                                {isEdit ? 'Save Changes' : 'Add Representative'}
                            </Button>
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
