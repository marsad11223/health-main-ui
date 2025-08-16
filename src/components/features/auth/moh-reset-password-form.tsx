'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import FormInputComponent from '@/components/ui/form-input-component';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    RegulatorsActivationSchema,
    regulatorsActivationSchema,
} from '@/lib/constants/schema';
import Link from 'next/link';
import { ROUTES } from '@/lib/constants/routes';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
//import Loader from '@/components/ui/loader';
import { LoaderIcon } from '@/assets/svgs';

export default function MohResetPasswordForm() {
    const pathname = usePathname();
    const {
        handleActivateUser,
        isActivateUserMutationLoading,
        isActivateUserMutationError,
        activateUserMutationError,
    } = useAuth();
    const form = useForm<RegulatorsActivationSchema>({
        resolver: zodResolver(regulatorsActivationSchema),
        defaultValues: { id: '', phone: '' },
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = form;

    const submit: SubmitHandler<RegulatorsActivationSchema> = async (data) => {
        console.log('data:', data);
        await handleActivateUser(data, 'reset');
    };

    return (
        <>
            <div className="mx-auto my-auto flex h-auto items-center justify-center bg-white p-6 lg:h-[390px]">
                <div className="m-2 border-transparent">
                    <p className="text-center text-[22px] font-medium tracking-wide text-[#101828] sm:text-[30px]">
                        Confirm Your Identity to Proceed
                    </p>
                    <p className="mb-8 mt-6 text-center text-[12px] font-normal text-[#667085] sm:mt-auto sm:text-[16px]">
                        Please enter your credentials below.
                    </p>

                    <form
                        onSubmit={handleSubmit(submit)}
                        className="mx-auto max-w-[360px] space-y-6"
                    >
                        <div>
                            <FormInputComponent
                                id="id"
                                label="ID Number"
                                placeholder="Enter your ID Number"
                                type={'text'}
                                error={errors.id?.message}
                                {...register('id')}
                            />
                        </div>
                        <div>
                            <FormInputComponent
                                id="phone"
                                label="Phone Number"
                                placeholder="Enter your Phone Number"
                                type="text"
                                error={errors.phone?.message}
                                {...register('phone')}
                            />
                        </div>
                        <Button
                            type="submit"
                            variant={'submit'}
                            className="w-full"
                        >
                            {isActivateUserMutationLoading ? (
                                <LoaderIcon className="size-5 animate-spin" />
                            ) : (
                                'Proceed'
                            )}
                        </Button>
                        {isActivateUserMutationError && (
                            <p className="mt-2 text-center text-sm text-red-500">
                                {(activateUserMutationError as any)?.data
                                    ?.message || 'User Activation failed'}
                            </p>
                        )}
                        {pathname.startsWith('/facility-owner') && (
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
                        )}
                    </form>
                </div>
            </div>
        </>
    );
}
