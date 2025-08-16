import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { useVerifyFacilityOwnerMutation } from '@/store/api-slices/facility-owner/health/employee-api';
import { useState } from 'react';

export const Schema = z.object({
    idNumber: z.string().min(1, 'ID is required'),
    registrationNumber: z.string().min(1, 'Registration Number is required'),
});

export default function EmployeeConfirmationModal({
    title,
    open,
    setShowFormModal,
    onOpenChange,
}: {
    title: string;
    open: boolean;
    setShowFormModal: (open: boolean) => void;
    onOpenChange: (open: boolean) => void;
}) {
    const [loading, setLoading] = useState(false);
    const [verifyFacilityOwner] = useVerifyFacilityOwnerMutation();

    const form = useForm({
        resolver: zodResolver(Schema),
        defaultValues: {
            idNumber: '',
            registrationNumber: '',
        },
    });

    const onSubmit = async (values: any) => {
        setLoading(true);
        const { data } = await verifyFacilityOwner(values);

        if (data && data.success) {
            toast.success('Health Professional Verified');
            setTimeout(() => {
                setLoading(false);
                onOpenChange(false);
                setShowFormModal(true);
                form.reset();
            }, 1000);
        } else {
            toast.error('Health Professional Verification Failed');
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseIcon={true} className="max-h-svh max-w-xl">
                <DialogHeader className="flex flex-row items-start justify-between">
                    <DialogTitle className="mb-3">{title}</DialogTitle>
                </DialogHeader>
                <Separator />

                {/* Form Starts Here */}
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="mt-2 space-y-4"
                    >
                        <div className="mx-2 space-y-4">
                            {/* Department Name Field */}
                            <FormField
                                control={form.control}
                                name="idNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-700 dark:text-gray-300">
                                            ID Number
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter ID Number"
                                                {...field}
                                                required
                                            />
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Description Field */}
                            <FormField
                                control={form.control}
                                name="registrationNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-700 dark:text-gray-300">
                                            Registration Number
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Registration Number"
                                                {...field}
                                                required
                                            />
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <Separator />

                        <DialogFooter className="flex w-full items-center justify-between sm:justify-between">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => onOpenChange(false)}
                            >
                                Cancel
                            </Button>
                            <Button type="submit" disabled={loading}>
                                {loading ? 'Verifying...' : 'Verify'}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
