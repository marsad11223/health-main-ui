'use client';

import React, { useState } from 'react';
import FormInputComponent from '@/components/ui/form-input-component';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MohLoginSchema, mohLoginSchema } from '@/lib/constants/schema';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants/routes';
import OTPInput from './opt-input';
import { useAuth } from '@/hooks/use-auth';
import Link from 'next/link';
import Loader from '@/components/ui/loader';

export default function RegulatorsLoginForm() {
    const [pinCode, setPinCode] = useState<null | number>(null);
    const { handleUserVerification, isLoading, isError, error } = useAuth();

    const form = useForm<MohLoginSchema>({
        resolver: zodResolver(mohLoginSchema),
        defaultValues: { email: '' },
    });
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = form;

    const submit: SubmitHandler<MohLoginSchema> = async (data) => {
        handleUserVerification({ ...data, password: pinCode });
    };
    const handleOTPComplete = (pin: any) => {
        setPinCode(pin);
    };
    return (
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
            <div>
                <div className="flex w-full justify-center space-x-2">
                    <OTPInput
                        label="Enter your 4-digit PIN"
                        labelClasses="text-left"
                        id="otp-code"
                        length={4}
                        required={false}
                        onChange={handleOTPComplete}
                    />
                </div>
            </div>
            <div>
                <div className="text-secondary-700">
                    <p className="text-sm text-[#475467]">
                        Forgot your password?{' '}
                        <Link
                            className="text-[#4264D0]"
                            href={ROUTES.authentication.resetPassword}
                        >
                            Reset
                        </Link>
                    </p>
                </div>
            </div>

            <Button
                type="submit"
                variant={'submit'}
                disabled={!pinCode || pinCode.toString().length !== 4}
                className="w-full"
            >
                {isLoading ? <Loader visible /> : 'Proceed'}
            </Button>
            {/*<Button
                type="button"
                variant={'outline'}
                className="w-full"
                onClick={() => signInWithKeyCloak('keycloak')}
            >
                {isLoading ? <Loader visible /> : 'Signin with keycloak'}
            </Button>*/}
            {isError && (
                <p className="mt-2 text-center text-sm text-red-500">
                    {(error as any)?.data?.message || 'Login failed'}
                </p>
            )}
        </form>
    );
}
