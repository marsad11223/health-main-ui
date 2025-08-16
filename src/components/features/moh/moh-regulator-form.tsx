'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ROUTES } from '@/lib/constants/routes';
import {
    MohRegulatorFormValues,
    mohRegulatorSchema,
} from '@/lib/constants/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';

type InputFieldProps = {
    label: string;
    name: keyof MohRegulatorFormValues;
    placeholder: string;
    type?: string;
    register: ReturnType<typeof useForm<MohRegulatorFormValues>>['register'];
    errors: Record<string, any>;
};

type Props = {
    showSubmitBtns?: boolean;
    showHeading?: boolean;
    width?: string;
    handleSaveData?: (data: MohRegulatorFormValues) => void;
    loading?: boolean;
    data?: MohRegulatorFormValues | null;
    isEditModalOpen?: boolean;
    setIsEditModalOpen?: any;
};

const InputField: React.FC<InputFieldProps> = ({
    label,
    name,
    placeholder,
    type = 'text',
    register,
    errors,
}) => (
    <div>
        <Input
            {...register(name, { required: `${label} is required` })}
            type={type}
            label={label}
            placeholder={placeholder}
            className={`w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors[name] ? 'border-red-500' : 'border-gray-300'
            }`}
            labelClasses="mb-1 block text-sm font-medium text-gray-700"
        />
        {errors[name] && (
            <p className="mt-1 text-sm text-red-500">{errors[name]?.message}</p>
        )}
    </div>
);

const Fieldset: React.FC<{ legend: string; children: React.ReactNode }> = ({
    legend,
    children,
}) => (
    <div>
        <legend className="px-2 py-1 text-sm font-semibold text-gray-700">
            {legend}
        </legend>
        <div className="rounded-lg border p-4">
            <div className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-8">
                {children}
            </div>
        </div>
    </div>
);

const MohRegulatoryForm: React.FC<Props> = ({
    showSubmitBtns = true,
    showHeading = true,
    setIsEditModalOpen,
    isEditModalOpen,
    handleSaveData,
    loading,
    data,
}) => {
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<MohRegulatorFormValues>({
        resolver: zodResolver(mohRegulatorSchema),
        defaultValues: data || {
            regulatoryBodyName: '',
            city: '',
            streetAddress: '',
            postalAddress: '',
            postalCode: '',
            phoneNumber: '',
            emailAddress: '',
            website: '',
            directorName: '',
            directorEmail: '',
            directorPhone: '',
            registrationNumber: '',
            kraPin: '',
            adminName: '',
            adminDesignation: '',
            adminEmail: '',
            adminPhone: '',
        },
    });

    const onSubmit: SubmitHandler<MohRegulatorFormValues> = (data) => {
        if (handleSaveData) {
            handleSaveData(data);
        }
    };

    useEffect(() => {
        if (data) {
            reset(data);
        }
    }, [data, reset]);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="">
            {showHeading && (
                <div className="mt-3">
                    <h1 className="mb-2 text-lg font-semibold md:text-2xl md:font-semibold">
                        Regulatory Body Profile
                    </h1>
                    <p className="mb-4 text-xs text-gray-600 md:text-sm">
                        Fill in the details of the regulatory body to be added
                    </p>
                </div>
            )}

            <div className="mt-4 min-h-screen items-center justify-center bg-gray-100">
                <div
                    className={`${isEditModalOpen ? 'w-full' : 'p-3'} w-full rounded-lg border border-[#D0D5DD] bg-white shadow md:p-8`}
                >
                    <form
                        className="space-y-6"
                        onSubmit={handleSubmit(onSubmit)}
                    >
                        {/* Organization Name */}
                        <div
                            className={`${isEditModalOpen ? 'w-full' : 'md:w-1/2 md:pr-5'}`}
                        >
                            <InputField
                                label="Name of Organization"
                                name="regulatoryBodyName"
                                placeholder="Enter organization name"
                                register={register}
                                errors={errors}
                            />
                        </div>

                        {/* Physical Address */}
                        <Fieldset legend="Physical Address">
                            <InputField
                                label="City"
                                name="city"
                                placeholder="City"
                                register={register}
                                errors={errors}
                            />
                            <InputField
                                label="Street Address"
                                name="streetAddress"
                                placeholder="Street Address"
                                register={register}
                                errors={errors}
                            />
                            <InputField
                                label="Postal Address"
                                name="postalAddress"
                                placeholder="Postal Address"
                                register={register}
                                errors={errors}
                            />
                            <InputField
                                label="Postal Code"
                                name="postalCode"
                                placeholder="Postal Code"
                                register={register}
                                errors={errors}
                            />
                        </Fieldset>

                        {/* Contact Information */}
                        <Fieldset legend="Contact Information">
                            <InputField
                                type="tel"
                                label="Phone Number"
                                name="phoneNumber"
                                placeholder="Phone Number"
                                register={register}
                                errors={errors}
                            />
                            <InputField
                                label="Email Address"
                                name="emailAddress"
                                placeholder="Email Address"
                                type="email"
                                register={register}
                                errors={errors}
                            />
                            <InputField
                                label="Website"
                                name="website"
                                placeholder="Website"
                                register={register}
                                errors={errors}
                            />
                        </Fieldset>

                        {/* Leadership Contact Information */}
                        <Fieldset legend="Leadership Contact Information">
                            <InputField
                                label="Director's Name"
                                name="directorName"
                                placeholder="Director's Name"
                                register={register}
                                errors={errors}
                            />
                            <InputField
                                label="Director's Email Address"
                                name="directorEmail"
                                placeholder="Director's Email Address"
                                type="email"
                                register={register}
                                errors={errors}
                            />
                            <InputField
                                type="tel"
                                label="Director's Phone Number"
                                name="directorPhone"
                                placeholder="Director's Phone Number"
                                register={register}
                                errors={errors}
                            />
                        </Fieldset>

                        {/* Legal Entity Information */}
                        <Fieldset legend="Legal Entity Information">
                            <InputField
                                label="Registration Number"
                                name="registrationNumber"
                                placeholder="Registration Number"
                                register={register}
                                errors={errors}
                            />
                            <InputField
                                label="KRA PIN"
                                name="kraPin"
                                placeholder="KRA PIN"
                                register={register}
                                errors={errors}
                            />
                        </Fieldset>

                        {/* Portal Admin Details */}
                        <Fieldset legend="Portal Admin Details">
                            <InputField
                                label="Full Name"
                                name="adminName"
                                placeholder="Full Name"
                                register={register}
                                errors={errors}
                            />
                            <InputField
                                label="Designation"
                                name="adminDesignation"
                                placeholder="Designation"
                                register={register}
                                errors={errors}
                            />
                            <InputField
                                label="Email Address"
                                name="adminEmail"
                                placeholder="Email Address"
                                type="email"
                                register={register}
                                errors={errors}
                            />
                            <InputField
                                type="tel"
                                label="Phone Number"
                                name="adminPhone"
                                placeholder="Phone Number"
                                register={register}
                                errors={errors}
                            />
                        </Fieldset>

                        {/* Buttons */}
                        {showSubmitBtns ? (
                            <div className="flex justify-between gap-4">
                                <Button
                                    type="button"
                                    variant={'outline'}
                                    size={'lg'}
                                    onClick={() => {
                                        if (isEditModalOpen) {
                                            setIsEditModalOpen(false);
                                        } else {
                                            router.back();
                                        }
                                    }}
                                >
                                    Cancel
                                </Button>

                                <Button
                                    type="submit"
                                    disabled={loading}
                                    size={'lg'}
                                >
                                    Save
                                </Button>
                            </div>
                        ) : (
                            <div className="flex justify-end">
                                <Button
                                    onClick={() =>
                                        router.push(
                                            ROUTES.moh.regulators('1').home,
                                        )
                                    } // replacw with route paths
                                    type="button"
                                    size={'lg'}
                                >
                                    Back
                                </Button>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default MohRegulatoryForm;
