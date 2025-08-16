'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import FormInputComponent from '@/components/ui/form-input-component';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SetPasswordSchema, setPasswordSchema } from '@/lib/constants/schema';
import { useAuth } from '@/hooks/use-auth';
import Loader from '@/components/ui/loader';
import { InvalidTokenIcon } from '@/assets/svgs';
import { LoaderIcon } from '@/assets/svgs';
import { ROUTES } from '@/lib/constants/routes';
import { useRouter, useParams } from 'next/navigation';

export default function SetPasswordForm() {
    const params = useParams();
    const router = useRouter();

    const token = params.token;
    const {
        isActivateUserMutationLoading,
        isActivateUserMutationError,
        activateUserMutationError,
    } = useAuth();
    const form = useForm<SetPasswordSchema>({
        resolver: zodResolver(setPasswordSchema),
        defaultValues: { password: '', confirmPassword: '' },
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = form;

    const submit: SubmitHandler<SetPasswordSchema> = async (data) => {
        console.log('data:', data);
        router.push(ROUTES.authentication.registrationComplete);
    };

    return (
        <>
            {!token && (
                <div className="mx-auto my-auto flex h-auto flex-col items-center justify-center bg-white p-6">
                    <InvalidTokenIcon />
                    <div className="m-2 border-transparent px-5">
                        <p className="mb-5 text-center text-[22px] font-medium tracking-wide text-[#101828] sm:text-[30px]">
                            Link Expired!
                        </p>
                        <p className="mb-8 mt-6 text-center text-[12px] font-normal text-[#667085] sm:mt-auto sm:text-[16px]">
                            The password setup link has expired for security
                            purposes.
                            <br /> Click the button below to request a new link,
                            and it will be sent
                            <br /> to your email.
                        </p>
                    </div>
                    <Button variant={'submit'} className="mx-auto w-2/4">
                        {isActivateUserMutationLoading ? (
                            <Loader visible />
                        ) : (
                            'Request a new link'
                        )}
                    </Button>
                </div>
            )}
            {token && (
                <div className="mx-auto my-auto flex h-auto items-center justify-center bg-white p-6">
                    <div className="m-2 border-transparent px-5">
                        <p className="my-5 text-center text-[22px] font-medium tracking-wide text-[#101828] sm:text-[30px]">
                            Welcome!
                        </p>
                        <p className="mb-8 mt-6 text-center text-[12px] font-normal text-[#667085] sm:mt-auto sm:text-[16px]">
                            To make your account secure, please create a <br />
                            password and confirm the password.
                        </p>

                        <form
                            onSubmit={handleSubmit(submit)}
                            className="mx-auto max-w-[360px] space-y-6"
                        >
                            <div>
                                <FormInputComponent
                                    id="password"
                                    label="Enter Password"
                                    placeholder="Enter Password"
                                    type={'password'}
                                    error={errors.password?.message}
                                    {...register('password')}
                                    required
                                />
                            </div>
                            <div>
                                <FormInputComponent
                                    id="confirmPassword"
                                    label="Confirm Password"
                                    placeholder="Confirm Password"
                                    type="password"
                                    error={errors.confirmPassword?.message}
                                    {...register('confirmPassword')}
                                    required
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
                                    'Save'
                                )}
                            </Button>
                            {isActivateUserMutationError && (
                                <p className="mt-2 text-center text-sm text-red-500">
                                    {(activateUserMutationError as any)?.data
                                        ?.message || 'User Activation failed'}
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
