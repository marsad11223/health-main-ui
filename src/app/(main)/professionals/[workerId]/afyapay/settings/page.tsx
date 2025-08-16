'use client';
import FormInputComponent from '@/components/ui/form-input-component';
import { Button } from '@/components/ui/button';
import { SubmitHandler, useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    AfyaPaySettingsSchema,
    afyaPaySettingsSchema,
} from '@/lib/constants/schema';
import { MailIcon } from '@/assets/svgs';
import { useGetAfyaPaySettingsQuery } from '@/store/api-slices/facility/afyapay-api';
import { useEffect } from 'react';

export default function AfyaPaySettings() {
    const { data: data } = useGetAfyaPaySettingsQuery();

    const settingsData = data?.data;

    const form = useForm<AfyaPaySettingsSchema>({
        resolver: zodResolver(afyaPaySettingsSchema),
        defaultValues: {
            name: '',
            profession: '',
            paymentMethod: '',
            walletPin: '',
            emails: ['test@email.com'],
            designation: '',
            streetAddress: '',
            city: '',
            county: '',
            countyNumber: '',
            nationality: '',
        },
    });

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = form;

    useEffect(() => {
        if (settingsData) {
            form.reset({
                name: settingsData?.personalInformation?.name || '',
                profession: settingsData?.personalInformation?.profession || '',
                paymentMethod:
                    settingsData?.personalInformation?.defaultPaymentMethod
                        ?.maskedNumber || '',
                walletPin: settingsData?.security?.walletPin || '',
                emails: settingsData?.emailAddresses || [''],
                streetAddress: settingsData?.address?.streetAddress || '',
                city: settingsData?.address?.city || '',
                county: settingsData?.address?.county?.name || '',
                countyNumber: settingsData?.address?.county?.code || '',
                nationality: settingsData?.nationality || '',
            });
        }
    }, [settingsData, form]);

    // useFieldArray for managing email fields
    const { fields, append, remove } = useFieldArray({
        control,
        name: 'emails' as never,
    });

    const submit: SubmitHandler<AfyaPaySettingsSchema> = async (data) => {
        console.log('data:', data);
    };

    return (
        <>
            <div className="mt-8 flex w-full flex-col space-y-6 lg:mt-0 lg:flex-row">
                <form
                    className="mt-8 w-full bg-white p-7"
                    onSubmit={handleSubmit(submit)}
                >
                    <div className="border-b border-[#EAECF0] pb-8">
                        <span className="text-[18px] font-semibold text-[#101828]">
                            Manage Settings
                        </span>
                    </div>
                    <div className="my-5 flex w-full flex-col justify-between lg:w-8/12 lg:flex-row">
                        <div className="w-2/5">
                            <span className="text-[14px] font-semibold text-[#344054]">
                                Personal information
                            </span>
                        </div>
                        <div className="mt-4 flex w-full flex-col justify-start space-y-4 md:flex-row md:space-x-4 md:space-y-0 lg:mt-0 lg:w-3/5">
                            <div className="w-full md:w-9/12">
                                <FormInputComponent
                                    id="name"
                                    label="Name"
                                    placeholder="Enter Name"
                                    type={'text'}
                                    error={errors.name?.message}
                                    {...register('name')}
                                />
                            </div>
                            <div className="w-full md:w-3/12">
                                <FormInputComponent
                                    id="profession"
                                    label="Profession"
                                    placeholder=""
                                    type={'text'}
                                    error={errors?.profession?.message}
                                    {...register('profession')}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="my-5 flex w-full flex-col justify-between lg:w-8/12 lg:flex-row">
                        <div className="w-2/5">
                            <span></span>
                        </div>
                        <div className="mt-4 flex w-full justify-start space-x-4 lg:mt-0 lg:w-3/5">
                            <div className="w-full">
                                <FormInputComponent
                                    id="paymentMethod"
                                    label="Default Payment method"
                                    placeholder="0721********"
                                    type={'text'}
                                    error={errors.paymentMethod?.message}
                                    {...register('paymentMethod')}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="my-5 flex w-full flex-col justify-between lg:w-8/12 lg:flex-row">
                        <div className="w-2/5">
                            <span className="text-[14px] font-semibold text-[#344054]">
                                Security
                            </span>
                        </div>
                        <div className="mt-3 flex w-full flex-col items-end justify-start space-y-4 md:flex-row md:space-x-4 md:space-y-0 lg:w-3/5">
                            <div className="w-full md:w-9/12">
                                <FormInputComponent
                                    id="walletPin"
                                    label="Wallet Pin"
                                    placeholder="Enter Pin"
                                    type={'password'}
                                    error={errors.walletPin?.message}
                                    {...register('walletPin')}
                                />
                            </div>
                            <div className="w-full md:w-3/12">
                                <Button className="w-full">Change Pin</Button>
                            </div>
                        </div>
                    </div>
                    <div className="h-[1px] w-full bg-[#EAECF0]" />
                    <div className="my-5 flex w-full flex-col justify-between lg:w-8/12 lg:flex-row">
                        <div className="w-2/5">
                            <span className="text-[14px] font-semibold text-[#344054]">
                                Email address
                            </span>
                            <br />
                            <span className="text-[14px] text-[#475467]">
                                Invoices will be sent to this email address.
                            </span>
                        </div>
                        <div className="mt-4 flex w-full flex-col justify-start space-y-4 lg:mt-0 lg:w-3/5">
                            {fields.map((field, index) => (
                                <div key={field.id} className="flex flex-col">
                                    <FormInputComponent
                                        id={`email-${index}`}
                                        icon={<MailIcon />}
                                        showIcon
                                        iconPosition="start"
                                        placeholder="Enter Email"
                                        type="email"
                                        error={errors.emails?.[index]?.message}
                                        {...register(
                                            `emails.${index}` as const,
                                        )}
                                    />
                                    {index > 0 && (
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            onClick={() => remove(index)}
                                            className="mt-1 text-sm text-red-500"
                                        >
                                            Remove
                                        </Button>
                                    )}
                                </div>
                            ))}
                            {fields.length < 2 && (
                                <span
                                    className="cursor-pointer text-[14px] font-medium text-[#475467]"
                                    onClick={() => append('')}
                                >
                                    + Add another
                                </span>
                            )}
                        </div>
                    </div>
                    {/* ... other form sections ... */}
                    <div className="h-[1px] w-full bg-[#EAECF0]" />
                    <div className="my-5 flex w-full flex-col justify-between lg:w-8/12 lg:flex-row">
                        <div className="w-2/5">
                            <span className="text-[14px] font-semibold text-[#344054]">
                                Street address
                            </span>
                        </div>
                        <div className="mt-4 flex w-full justify-start space-x-4 lg:mt-0 lg:w-3/5">
                            <div className="w-full">
                                <FormInputComponent
                                    id="streetAddress"
                                    placeholder="Desai Road Ngara"
                                    type={'text'}
                                    error={errors.streetAddress?.message}
                                    {...register('streetAddress')}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="h-[1px] w-full bg-[#EAECF0]" />
                    <div className="my-5 flex w-full flex-col justify-between lg:w-8/12 lg:flex-row">
                        <div className="w-2/5">
                            <span className="text-[14px] font-semibold text-[#344054]">
                                City
                            </span>
                        </div>
                        <div className="mt-4 flex w-full justify-start space-x-4 lg:mt-0 lg:w-3/5">
                            <div className="w-full">
                                <FormInputComponent
                                    id="city"
                                    placeholder="Nairobi"
                                    type={'text'}
                                    error={errors.city?.message}
                                    {...register('city')}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="h-[1px] w-full bg-[#EAECF0]" />
                    <div className="my-5 flex w-full flex-col justify-between lg:w-8/12 lg:flex-row">
                        <div className="w-2/5">
                            <span className="text-[14px] font-semibold text-[#344054]">
                                County
                            </span>
                        </div>
                        <div className="mt-4 flex w-full justify-start space-x-4 lg:mt-0 lg:w-3/5">
                            <div className="flex w-full flex-row space-x-4 md:w-2/3">
                                <div className="w-full md:w-1/2">
                                    <FormInputComponent
                                        id="county"
                                        placeholder="Nairobi"
                                        type={'text'}
                                        error={errors.county?.message}
                                        {...register('county')}
                                    />
                                </div>
                                <div className="w-full md:w-1/2">
                                    <FormInputComponent
                                        id="countyNumber"
                                        placeholder="47"
                                        type={'text'}
                                        error={errors.countyNumber?.message}
                                        {...register('countyNumber')}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="h-[1px] w-full bg-[#EAECF0]" />
                    <div className="my-5 flex w-full flex-col justify-between lg:w-8/12 lg:flex-row">
                        <div className="w-2/5">
                            <span className="text-[14px] font-semibold text-[#344054]">
                                Nationality
                            </span>
                        </div>
                        <div className="mt-4 flex w-full justify-start space-x-4 lg:mt-0 lg:w-3/5">
                            <div className="w-full md:w-2/3">
                                <div className="w-full">
                                    <FormInputComponent
                                        id="nationality"
                                        placeholder="Enter Nationality"
                                        type={'text'}
                                        error={errors.nationality?.message}
                                        {...register('nationality')}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* <div className="mt-8 flex w-full md:mt-4 md:justify-end">
                        <Button className="w-full md:w-auto" type="submit">
                            Submit
                        </Button>
                    </div> */}
                </form>
            </div>
        </>
    );
}
