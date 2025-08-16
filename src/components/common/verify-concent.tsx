// components/AddHealthProfessionalModal.tsx
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import {
    HealthProfessionalFormData,
    healthProfessionalSchema,
} from '@/lib/constants/schema';
import { Separator } from '../ui/separator';

type Props = {
    title?: string;
    open: boolean;
    onOpenChange: (showAdd: boolean) => void;
    onSubmit: (data: HealthProfessionalFormData) => void; // Parent handles submission
    isSubmitting?: boolean;
};

export const VerifyUser: React.FC<Props> = ({
    onSubmit,
    isSubmitting,
    title,
    open,
    onOpenChange,
}) => {
    const form = useForm<HealthProfessionalFormData>({
        resolver: zodResolver(healthProfessionalSchema),
        defaultValues: {
            idNumber: '',
            licenseNumber: '',
        },
    });

    const handleSubmit = (values: HealthProfessionalFormData) => {
        onSubmit(values); // Let parent handle API call
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                </DialogHeader>

                <Separator className="my-2" />

                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(handleSubmit)}
                        className="mx-1 space-y-4"
                    >
                        <FormField
                            control={form.control}
                            name="idNumber"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>ID Number*</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter ID"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="licenseNumber"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>License Number*</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter License Number"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="mt-6 flex justify-between">
                            <Button
                                type="button"
                                variant="outline"
                                size={'sm'}
                                onClick={() => onOpenChange(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                size={'sm'}
                                type="submit"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Verifying...' : 'Verify'}
                            </Button>
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
};
