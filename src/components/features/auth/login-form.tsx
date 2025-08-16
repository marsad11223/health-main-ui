'use client';

import React from 'react';
import Image from 'next/image';
import { useAuth } from '@/hooks/use-auth';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants/routes';
import { zodResolver } from '@hookform/resolvers/zod';
import { SubmitHandler, useForm } from 'react-hook-form';
import { LoginSchema, loginSchema } from '@/lib/constants/schema';
import FormInputComponent from '@/components/ui/form-input-component';
import Link from 'next/link';
import { LoaderIcon } from '@/assets/svgs';
export default function LoginForm() {
    const pathname = usePathname();
    const form = useForm<LoginSchema>({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: '', password: '' },
    });

    const { handleFacilityVerification, isLoading, isError, error } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = form;

    const submit: SubmitHandler<LoginSchema> = async (data) => {
        handleFacilityVerification(data);
    };
    return (
        <div className="flex h-full w-full items-center justify-center">
            <div className="m-2 border-transparent">
                <Image
                    src="/auth/login/logo.svg"
                    alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                    width={316}
                    height={42}
                    className="object-fit mx-auto my-8 min-w-[100px] md:m-8"
                />
                <p className="text-center text-[22px] font-medium tracking-wide text-[#101828] sm:text-[30px]">
                    Sign in to HealthPro As A<br /> Facility{' '}
                    {pathname.startsWith('/facility-owner')
                        ? 'Owner'
                        : 'Portal'}
                </p>
                <p className="mb-8 mt-6 text-center text-[12px] font-normal text-[#667085] sm:mt-auto sm:text-[16px]">
                    Please enter your credentials below.
                </p>

                <form
                    onSubmit={handleSubmit(submit)}
                    className="max-w-[360px] space-y-6"
                >
                    <FormInputComponent
                        id="email"
                        label="Email"
                        placeholder="Enter your Email"
                        type={'email'}
                        error={errors.email?.message}
                        {...register('email')}
                    />
                    <FormInputComponent
                        id="password"
                        label="Password"
                        placeholder="Enter your Password"
                        type="password"
                        error={errors.password?.message}
                        {...register('password')}
                    />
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
                    <Button type="submit" variant={'submit'} className="w-full">
                        {isLoading ? (
                            <LoaderIcon className="size-5 animate-spin" />
                        ) : (
                            'Proceed'
                        )}
                    </Button>
                    {/*<Button
                        type="button"
                        variant={'outline'}
                        className="w-full"
                        onClick={() => signInWithKeyCloak('keycloak')}
                    >
                        {isLoading ? (
                            <Loader visible />
                        ) : (
                            'Signin with keycloak'
                        )}
                    </Button>*/}
                    {isError && (
                        <p className="mt-2 text-center text-sm text-red-500">
                            {(error as any)?.data?.message || 'Login failed'}
                        </p>
                    )}
                </form>
            </div>
        </div>
    );
}
