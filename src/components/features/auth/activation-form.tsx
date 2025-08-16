'use client';

import React from 'react';
import FormInputComponent from '@/components/ui/form-input-component';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    RegulatorsActivationSchema,
    regulatorsActivationSchema,
} from '@/lib/constants/schema';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import Loader from '@/components/ui/loader';

export default function RegulatorActivationForm() {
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
        await handleActivateUser(data);
    };
    return (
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

            <Button type="submit" variant={'submit'} className="w-full">
                {isActivateUserMutationLoading ? <Loader visible /> : 'Proceed'}
            </Button>
            {isActivateUserMutationError && (
                <p className="mt-2 text-center text-sm text-red-500">
                    {(activateUserMutationError as any)?.data?.message ||
                        'User Activation failed'}
                </p>
            )}
        </form>
    );
}
