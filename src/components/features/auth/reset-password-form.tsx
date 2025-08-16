'use client';

import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import FormInputComponent from '@/components/ui/form-input-component';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    ResetPasswordSchema,
    resetPasswordSchema,
} from '@/lib/constants/schema';
import Link from 'next/link';
import { ROUTES } from '@/lib/constants/routes';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { useForgotPasswordMutation } from '@/store/api-slices/auth/auth-slice';
import { toast } from 'sonner';

export default function ResetPasswordForm() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [initiateResetPassword, { isLoading, isError, isSuccess }] =
        useForgotPasswordMutation();

    const form = useForm<ResetPasswordSchema>({
        resolver: zodResolver(resetPasswordSchema),
        defaultValues: { email: '' },
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = form;

    useEffect(() => {
        if (isError) {
            toast.error('Error initiating password reset:', {
                description: 'Please try again later.',
            });
        } else if (isSuccess) {
            toast.success('Password reset instructions sent to your email.', {
                description: 'Please check your inbox.',
            });
            setIsModalOpen(true);
        }
    }, [isError, isLoading, isSuccess]);

    const submit: SubmitHandler<ResetPasswordSchema> = async (data) => {
        try {
            await initiateResetPassword({ username: data.email });
        } catch (error) {
            toast.error('Error initiating password reset:', {
                description: String(error),
            });
        }
    };

    return (
        <>
            <div className="flex h-full w-full items-center justify-center">
                <div className="m-2 border-transparent">
                    <div>
                        <Image
                            src="/auth/login/logo.svg"
                            alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                            width={316}
                            height={42}
                            className="object-fit mx-auto my-8 min-w-[100px] md:m-8"
                        />
                    </div>
                    <p className="text-center text-[22px] font-medium tracking-wide text-[#101828] sm:text-[30px]">
                        Sign in to HealthPro As
                        <br /> Facility Owner
                    </p>
                    <p className="mb-8 mt-6 text-center text-[12px] font-normal text-[#667085] sm:mt-auto sm:text-[16px]">
                        Please enter your credentials below.
                    </p>

                    <form
                        onSubmit={handleSubmit(submit)}
                        className="max-w-[360px] space-y-6"
                    >
                        <div>
                            <FormInputComponent
                                id="email"
                                label="Email"
                                placeholder="Enter your Email"
                                type={'email'}
                                error={errors.email?.message}
                                {...register('email')}
                            />
                        </div>
                        <Button
                            type="submit"
                            variant={'submit'}
                            className="w-full"
                        >
                            {isLoading ? 'Loading...' : 'Proceed'}
                        </Button>
                        <div>
                            <Link
                                className="text-secondary-700"
                                href={ROUTES.authentication.register}
                            >
                                <p className="text-center text-sm text-[#475467]">
                                    Don’t have an account?{' '}
                                    <span className="text-[#4264D0]">
                                        Register
                                    </span>
                                </p>
                            </Link>
                        </div>
                    </form>
                </div>
            </div>

            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent showCloseIcon={false}>
                    <DialogHeader>
                        <DialogTitle className="sr-only">
                            Reset Your Password
                        </DialogTitle>
                        <div>
                            <div className="mt-5">
                                <div>
                                    <Image
                                        src="/auth/login/logo.svg"
                                        alt={
                                            process.env.NEXT_PUBLIC_APP_NAME ||
                                            ''
                                        }
                                        width={174}
                                        height={24}
                                        className="object-fit mx-auto my-2"
                                    />
                                </div>
                                <p className="text-center text-2xl font-medium tracking-wide text-[#101828]">
                                    Reset your password
                                </p>
                            </div>
                            <hr className="mt-8 w-full" />
                            <div className="mt-6">
                                <p className="font-semibold">Hey,</p>
                                <p className="mt-2 text-[#02072c96]">
                                    We&apos;ve sent the Password reset
                                    instructions to{' '}
                                    <span className="font-semibold">
                                        {form.getValues('email')}
                                    </span>
                                    . Go to email to reset your password
                                </p>
                            </div>
                            <div className="mt-8 pb-6">
                                <Button
                                    variant={'submit'}
                                    className="w-full"
                                    onClick={() => setIsModalOpen(false)}
                                >
                                    Go to Email
                                </Button>
                            </div>
                        </div>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
        </>
    );
}
