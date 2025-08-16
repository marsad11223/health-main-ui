'use client';

import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useEffect } from 'react';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { SupplierPaymentDetail } from '@/types/types';

const paymentDetailSchema = z.object({
    bankName: z.string().min(1, 'Bank name is required'),
    accountNumber: z.string().min(1, 'Account number is required'),
    branch: z.string().min(1, 'Branch is required'),
    swiftCode: z.string().optional(),
});

type PaymentDetailFormValues = z.infer<typeof paymentDetailSchema>;

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    data?: SupplierPaymentDetail | null;
    isEdit?: boolean;
    onSubmit?: (data: SupplierPaymentDetail) => void;
};

export function PaymentDetailsModal({
    open,
    onOpenChange,
    data,
    isEdit,
    onSubmit,
}: Props) {
    const form = useForm<PaymentDetailFormValues>({
        resolver: zodResolver(paymentDetailSchema),
        defaultValues: {
            bankName: '',
            accountNumber: '',
            branch: '',
            swiftCode: '',
        },
    });

    useEffect(() => {
        if (data) {
            form.reset({
                bankName: data.bankName,
                accountNumber: data.accountNumber,
                branch: data.branch,
                swiftCode: data.swiftCode || '',
            });
        }
    }, [data, form]);

    const handleSubmit = (values: PaymentDetailFormValues) => {
        const submitData: SupplierPaymentDetail = {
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
                        {isEdit
                            ? 'Edit Payment Details'
                            : 'Add Payment Details'}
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
                                name="bankName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Bank Name</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter bank name"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="branch"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Branch</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter branch"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="accountNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Account Number</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter account number"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="swiftCode"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            SWIFT Code (Optional)
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter SWIFT code"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="flex justify-end gap-3">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => onOpenChange(false)}
                            >
                                Cancel
                            </Button>
                            <Button type="submit">
                                {isEdit
                                    ? 'Save Changes'
                                    : 'Add Payment Details'}
                            </Button>
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
