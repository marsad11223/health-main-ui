// app/@modal/clusters/add/page.tsx
'use client';
import React from 'react';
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
import { useState } from 'react';
import Image from 'next/image';

export const schema = z
    .object({
        password: z.string().min(1, 'new password must not be empty.'),
        confirmPassword: z.string().optional(),
    })
    .refine(
        (data) => {
            if (data.password || data.confirmPassword) {
                return data.password === data.confirmPassword;
            }
            return true;
        },
        {
            message: 'The new Password and confirm Password must be the same.',
            path: ['confirmPassword'],
        },
    );

export default function RestPasswordForm({
    className = 'mx-auto mt-10 w-1/2 space-y-4 rounded-lg bg-white p-5',
    onOpenChange,
    setShowTitle,
}: {
    className?: string;
    setShowTitle?: any;
    onOpenChange: () => void;
}) {
    const form = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            password: '',
            confirmPassword: '',
        },
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [open, setOpen] = useState<boolean>(false);

    const onSubmit = (values: any, e: any) => {
        e.preventDefault();
        console.log('Form Submitted:', values);
        //onOpenChange();
        setShowTitle(false); // Hide the title if needed
        setOpen(true); // Open the dialog
    };
    const PasswordIcon = showPassword ? EyeOff : Eye;
    const confirmPasswordIcon = showConfirmPassword ? EyeOff : Eye;

    return (
        <>
            {!open && (
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className={className}
                    >
                        <div className="mx-2 mb-5 space-y-4">
                            <>
                                <FormField
                                    control={form.control}
                                    name="password"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-gray-700 dark:text-gray-300">
                                                New Password
                                            </FormLabel>
                                            <FormControl>
                                                <div className="relative">
                                                    <Input
                                                        placeholder="Enter New Password"
                                                        {...field}
                                                        error={
                                                            form.formState
                                                                .errors.password
                                                        }
                                                        type={
                                                            showPassword
                                                                ? 'text'
                                                                : 'password'
                                                        }
                                                        endIcon={PasswordIcon}
                                                        onIconClick={() =>
                                                            setShowPassword(
                                                                (prev) => !prev,
                                                            )
                                                        }
                                                    />
                                                </div>
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="confirmPassword"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-gray-700 dark:text-gray-300">
                                                Confirm New Password
                                            </FormLabel>
                                            <FormControl>
                                                <div className="relative">
                                                    <Input
                                                        placeholder="Confirm New Password"
                                                        {...field}
                                                        error={
                                                            form.formState
                                                                .errors
                                                                .confirmPassword
                                                        }
                                                        type={
                                                            showConfirmPassword
                                                                ? 'text'
                                                                : 'password'
                                                        }
                                                        endIcon={
                                                            confirmPasswordIcon
                                                        }
                                                        onIconClick={() =>
                                                            setShowConfirmPassword(
                                                                (prev) => !prev,
                                                            )
                                                        }
                                                    />
                                                </div>
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                            </>
                        </div>

                        <Button className="w-full" type="submit">
                            Proceed
                        </Button>
                    </form>
                </Form>
            )}

            {open && (
                <div className="mx-auto flex h-full w-full flex-col items-center justify-center rounded-lg bg-white px-6 md:p-0">
                    <div className="flex h-full w-full flex-col items-center justify-center px-6 md:p-0">
                        <Image
                            src="/auth/login/registration-complate.svg"
                            alt={'login image'}
                            className="rounded-lg object-cover object-center"
                            width={107}
                            height={96}
                        />
                        <p className="text-center text-[24px] font-bold text-black">
                            Your Password has successfully been updated
                        </p>
                        <p className="my-5 text-center text-sm text-gray-600">
                            You may now use your new password to sign in to your
                            account
                        </p>
                        <div className="mt-10 w-10/12">
                            <Button
                                onClick={(e) => {
                                    e.preventDefault();
                                    setOpen(false);
                                    onOpenChange();
                                    setShowTitle(true);
                                }}
                                type="button"
                                variant={'submit'}
                                className="w-full"
                            >
                                Proceed
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
