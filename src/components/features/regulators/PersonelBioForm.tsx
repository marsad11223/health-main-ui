import FormInputComponent from '@/components/ui/form-input-component';
import React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { SubmitHandler, useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { useUpdatePersonalBioMutation } from '@/store/api-slices/regulators/bio-api';
import { toast } from 'sonner';
import {
    PersonalBio,
    PersonalBioPayload,
    personalBioSchema,
} from '@/components/features/dashboard/regulators/organization/organization-schemas';
import { useRouter } from 'next/navigation';

interface BioConformationFormProps {
    onEditclick?: () => void;
    isEdit?: boolean;
    setIsModalOpen?: React.Dispatch<React.SetStateAction<boolean>> | undefined;
    userData?: PersonalBio;
}

const BioConformationForm: React.FC<BioConformationFormProps> = ({
    onEditclick,
    isEdit = false,
    setIsModalOpen,
    userData,
}) => {
    const router = useRouter();

    const [updateBio] = useUpdatePersonalBioMutation();

    const form = useForm<PersonalBio>({
        resolver: zodResolver(personalBioSchema),
        defaultValues: {
            name: userData?.name || '',
            email: userData?.email || '',
            phoneNumber: userData?.phoneNumber || '',
            designation: userData?.designation || '',
        },
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = form;

    const submit: SubmitHandler<PersonalBioPayload> = async (data) => {
        if (!isEdit) {
            router.push('/regulators/organization');
        } else {
            try {
                const res = await updateBio(data).unwrap();
                if (res.success) {
                    toast.success(res.message ?? 'Personal Bio updated');
                    router.push('/regulators/organization');
                } else {
                    toast.error(res.message ?? 'Failed to update bio');
                }
            } catch (_error) {
                // toast shown in middleware
            }
        }
    };

    return (
        <div className="w-full max-w-lg rounded-lg bg-white p-4 shadow-md md:px-8 md:py-4">
            {/* Title */}
            <h2 className="mb-4 text-center text-base font-semibold text-gray-700 md:text-xl">
                {isEdit
                    ? 'Update your Details '
                    : 'Please Confirm your Details Below'}
            </h2>

            {/* Form */}
            <form
                onSubmit={handleSubmit(submit)}
                className="rounded-lg border border-gray-200"
            >
                <div className="space-y-2 px-3 md:p-4">
                    <div>
                        <FormInputComponent
                            id="name"
                            label="Full Name of Regulator"
                            placeholder="John Doe"
                            type={'text'}
                            disabled={isEdit ? false : true}
                            error={errors.name?.message}
                            {...register('name')}
                        />
                    </div>

                    <div>
                        <FormInputComponent
                            id="email"
                            label="Email Address"
                            placeholder="johndoe@gmail.com"
                            type={'text'}
                            disabled={isEdit ? false : true}
                            error={errors.email?.message}
                            {...register('email')}
                        />
                    </div>

                    <div>
                        <FormInputComponent
                            id="phoneNumber"
                            label="Phone Number"
                            placeholder="+254712345678"
                            type={'text'}
                            disabled={isEdit ? false : true}
                            error={errors.phoneNumber?.message}
                            {...register('phoneNumber')}
                        />
                    </div>

                    <div>
                        <FormInputComponent
                            id="designation"
                            label="Designation"
                            placeholder="Regulatory Body Super Admin"
                            type={'text'}
                            disabled={true}
                            {...register('designation')}
                        />
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex justify-between border-t border-gray-200 p-4">
                    <Button
                        onClick={
                            isEdit
                                ? () => setIsModalOpen && setIsModalOpen(false)
                                : onEditclick
                        }
                        type="button"
                        variant="default"
                        className="!w-[30%] rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-100"
                    >
                        {isEdit ? 'Cancel' : 'Edit'}
                    </Button>

                    <Button
                        type={isEdit ? 'submit' : 'button'}
                        variant={'submit'}
                        onClick={() => {
                            if (!isEdit) {
                                router.push('/regulators/organization');
                            } else {
                                if (!form.formState.isSubmitting) {
                                    form.handleSubmit(submit);
                                }
                            }
                        }}
                        className="!w-[30%] rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
                    >
                        {isEdit ? 'Save' : 'Submit'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default BioConformationForm;
