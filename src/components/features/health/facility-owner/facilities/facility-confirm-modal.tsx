'use client';

import React, { useEffect, useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { useVerifyFacilityOwnerMutation } from '@/store/api-slices/facility-owner/health/employee-api';
import { toast } from 'sonner';
import FacilitiesFormModal from '@/components/features/health/facility-owner/facilities/facilities-form-modal';

const formSchema = z
    .object({
        isRegistered: z.enum(['yes', 'no']),
        kmpduNumber: z
            .string()
            .min(5, 'KMPDU Number must be at least 5 characters')
            .optional()
            .or(z.literal('')), // Allow empty string for optional field
    })
    .refine(
        (data) =>
            data.isRegistered === 'no' ||
            (data.kmpduNumber && data.kmpduNumber.length >= 5),
        {
            message: 'KMPDU Number is required',
            path: ['kmpduNumber'],
        },
    );

const FacilityConfirmModal = ({
    open,
    onOpenChange,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) => {
    const [addFacility, setAddFacility] = useState(false);

    const [isRegistered, setIsRegistered] = useState('no');
    const [verifyFacilityOwner, { isLoading }] =
        useVerifyFacilityOwnerMutation();

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            isRegistered: 'no',
            kmpduNumber: '',
        },
    });

    async function onSubmit(values: any) {
        try {
            if (isRegistered === 'no') {
                setAddFacility(true);

                form.reset({
                    isRegistered: 'no',
                    kmpduNumber: '',
                });
            } else {
                const res = await verifyFacilityOwner(values);

                if (res.data?.success) {
                    toast.success(res.data.message);
                    setAddFacility(true);

                    form.reset({
                        isRegistered: 'no',
                        kmpduNumber: '',
                    });
                }
            }
        } catch (error) {
            console.error('error:', error);
        } finally {
            onOpenChange(false);
        }
    }

    useEffect(() => {
        if (!open) {
            setIsRegistered('no');
        }
    }, [open, form]);

    return (
        <>
            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent
                    showCloseIcon={true}
                    className="max-h-svh max-w-xl"
                >
                    <DialogHeader className="flex flex-row items-start justify-between">
                        <DialogTitle className="mb-3">
                            Add a Health Facility
                        </DialogTitle>
                    </DialogHeader>

                    <div>
                        <div className="flex items-center justify-between text-sm font-bold">
                            <h6 className="text-black">Form Filled</h6>
                            <span className="text-primary">56%</span>
                        </div>
                    </div>

                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className="mx-3 space-y-4"
                        >
                            {/* Radio Group for Facility Registration */}
                            <FormField
                                control={form.control}
                                name="isRegistered"
                                render={({}) => (
                                    <FormItem>
                                        <FormLabel>
                                            Is the Facility already Registered?
                                        </FormLabel>
                                        <RadioGroup
                                            className="flex gap-4"
                                            defaultValue="no"
                                            onValueChange={(value) => {
                                                setIsRegistered(value);
                                                form.setValue(
                                                    'isRegistered',
                                                    value,
                                                );
                                            }}
                                        >
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem
                                                    value="yes"
                                                    id="yes"
                                                />
                                                <Label htmlFor="yes">Yes</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem
                                                    value="no"
                                                    id="no"
                                                />
                                                <Label htmlFor="no">No</Label>
                                            </div>
                                        </RadioGroup>
                                    </FormItem>
                                )}
                            />

                            {/* KMPDU Number Input (only if registered) */}
                            {isRegistered === 'yes' && (
                                <FormField
                                    control={form.control}
                                    name="kmpduNumber"
                                    render={({
                                        field,
                                        fieldState: { error },
                                    }) => (
                                        <FormItem>
                                            <FormLabel className="text-gray-700">
                                                Enter KMPDU Number*
                                            </FormLabel>
                                            <Input
                                                placeholder="Enter KMPDU Number"
                                                {...field}
                                                error={error}
                                            />
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            )}

                            {/* Submit Button */}
                            <div className="flex-end flex justify-end">
                                <Button
                                    disabled={isLoading}
                                    type="submit"
                                    className=""
                                >
                                    Proceed
                                </Button>
                            </div>
                        </form>
                    </Form>
                </DialogContent>
            </Dialog>
            <FacilitiesFormModal
                open={addFacility}
                onOpenChange={setAddFacility}
                title="Add Facilities"
            />
        </>
    );
};

export default FacilityConfirmModal;
