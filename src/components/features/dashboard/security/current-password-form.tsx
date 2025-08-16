// app/@modal/clusters/add/page.tsx
'use client';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
} from '@/components/ui/form';
import * as z from 'zod';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff } from 'lucide-react';

export const schema = z.object({
    currentPassword: z.string().min(1, 'The Password entered is incorrect.'),
});

export default function ClusterForm({
    className = 'mx-auto mt-10 w-1/2 space-y-4 rounded-lg bg-white p-5',
    onVerified,
}: {
    className?: string;
    onVerified?: () => void;
}) {
    const form = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            currentPassword: '',
        },
    });

    const [showPassword, setShowPassword] = useState(false);
    const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

    const handleClose = () => {};

    const onSubmit = async (values: any) => {
        const isCorrect = await verifyCurrentPassword(values.currentPassword); // mock or real API call
        if (isCorrect) {
            onVerified?.(); // move to next step
            handleClose();
        } else {
            form.setError('currentPassword', {
                message: 'The Password entered is incorrect.',
            });
        }
    };

    const PasswordIcon = showPassword ? EyeOff : Eye;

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
                            name="currentPassword"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700 dark:text-gray-300">
                                        Password
                                    </FormLabel>
                                    <FormControl>
                                        <div className="relative">
                                            <Input
                                                type={
                                                    showPassword
                                                        ? 'text'
                                                        : 'password'
                                                }
                                                placeholder="Enter Current Password"
                                                {...field}
                                                error={
                                                    form.formState.errors
                                                        .currentPassword
                                                }
                                                endIcon={PasswordIcon}
                                                onIconClick={
                                                    togglePasswordVisibility
                                                }
                                            />
                                        </div>
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                    </div>

                    <div className="flex w-full items-center justify-center">
                        <Button size={'lg'} className="w-full" type="submit">
                            Proceed
                        </Button>
                    </div>
                </form>
            </Form>
        </>
    );
}
// mock API
async function verifyCurrentPassword(password: string): Promise<boolean> {
    return password === '123456'; // Replace with real validation
}
