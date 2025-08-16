import { Button } from '@/components/ui/button';
import FormInputComponent from '@/components/ui/form-input-component';
import MultiSelect from '@/components/ui/MultiSelect';
import { CircleAlert } from 'lucide-react';

import React, { useEffect } from 'react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    createRegulatorsSettingsSchema,
    RegulatorsSettingsSchema,
} from '@/lib/constants/schema';

interface ModalContentProps {
    heading: string;
    inputs: {
        id: string;
        label: string;
        placeholder: string;
        type: string;
        registerName: string;
        options?: string[];
    }[];
    onClose: () => void;
    onSubmit: (data: RegulatorsSettingsSchema) => void;
    isSubmitting?: boolean;
    singleLicenseData?: any;
    activeTab: number;
}

const ModalContent = ({
    heading,
    inputs,
    onSubmit,
    isSubmitting,
    singleLicenseData,
    activeTab,
}: ModalContentProps) => {
    const form = useForm<RegulatorsSettingsSchema>({
        resolver: zodResolver(createRegulatorsSettingsSchema(activeTab)),
        defaultValues: {
            licenseName: '',
            description: '',
            duration: '',
            qualification: '',
            licenseFees: 0,
            durationType: '',
            selectCader: '',
            facilitylevel: '',
            renewable: '',
            ...singleLicenseData,
        },
    });

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors },
    } = form;

    console.log(errors, 'errors');

    const submit: SubmitHandler<RegulatorsSettingsSchema> = async (data) => {
        onSubmit(data);
    };

    useEffect(() => {
        // Reset form with new singleData
        if (singleLicenseData) {
            reset(singleLicenseData); // Reset the form with new data

            // Explicitly set dropdown values
            if (singleLicenseData.duration) {
                setValue('duration' as any, singleLicenseData.duration || '');
            }
            if (singleLicenseData.durationType) {
                setValue(
                    'durationType' as any,
                    singleLicenseData.durationType || '',
                );
            }
        }
    }, [singleLicenseData, reset, setValue]);

    return (
        <DialogHeader>
            <DialogTitle>
                {singleLicenseData ? 'Edit' : 'Add'} {heading}
            </DialogTitle>
            {/* only for ARIA */}
            <DialogDescription>
                {singleLicenseData ? 'Edit' : 'Add New'} License
            </DialogDescription>

            <form className="space-y-3" onSubmit={handleSubmit(submit)}>
                {inputs.map((input, index) => {
                    if (input.type === 'multi-select') {
                        const defaultValue =
                            singleLicenseData?.[
                                input.registerName as keyof RegulatorsSettingsSchema
                            ] || [];
                        return (
                            <MultiSelect
                                key={index}
                                input={{ ...input, defaultValue }}
                                setValue={setValue}
                                error={
                                    errors[
                                        input.registerName as keyof RegulatorsSettingsSchema
                                    ]?.message
                                }
                            />
                        );
                    }

                    if (
                        input.type === 'select' &&
                        input.id === 'facilitylevel'
                    ) {
                        return (
                            <>
                                <div key={index} className="w-full">
                                    <label
                                        htmlFor={input.id}
                                        className="block pb-2 text-sm font-medium text-gray-700"
                                    >
                                        {input.label}
                                    </label>

                                    <Select
                                        value={String(
                                            form.watch(
                                                input.registerName as keyof RegulatorsSettingsSchema,
                                            ),
                                        )}
                                        onValueChange={(value) =>
                                            setValue(
                                                input.registerName as keyof RegulatorsSettingsSchema,
                                                value || '',
                                            )
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue
                                                placeholder={
                                                    input.placeholder ||
                                                    'Select an option'
                                                }
                                            />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {input.options?.map(
                                                (option, optIndex) => (
                                                    <SelectItem
                                                        key={optIndex}
                                                        value={option}
                                                    >
                                                        {option}
                                                    </SelectItem>
                                                ),
                                            )}
                                        </SelectContent>

                                        <span className="mt-1 text-sm text-red-500">
                                            {
                                                errors[
                                                    input.registerName as keyof RegulatorsSettingsSchema
                                                ]?.message
                                            }{' '}
                                        </span>
                                    </Select>
                                </div>
                            </>
                        );
                    }

                    if (input.id === 'duration') {
                        const durationInputs = inputs.filter(
                            (i) =>
                                i.id === 'duration' || i.id === 'durationType',
                        );

                        return (
                            <>
                                <div
                                    key={index}
                                    className="flex w-full flex-col gap-4 md:flex-row md:gap-0 md:space-x-4"
                                >
                                    {durationInputs.map(
                                        (durationInput, subIndex) => (
                                            <>
                                                <div
                                                    key={subIndex}
                                                    className="w-full md:w-1/2"
                                                >
                                                    <label
                                                        htmlFor={
                                                            durationInput.id
                                                        }
                                                        className="block pb-2 text-sm font-medium text-gray-700"
                                                    >
                                                        {durationInput.label}
                                                    </label>

                                                    <Select
                                                        value={String(
                                                            form.watch(
                                                                durationInput.registerName as keyof RegulatorsSettingsSchema,
                                                            ),
                                                        )}
                                                        onValueChange={(
                                                            value,
                                                        ) =>
                                                            setValue(
                                                                durationInput.registerName as keyof RegulatorsSettingsSchema,
                                                                value || '',
                                                            )
                                                        }
                                                    >
                                                        <SelectTrigger>
                                                            <SelectValue
                                                                placeholder={
                                                                    durationInput.placeholder ||
                                                                    'Select an option'
                                                                }
                                                            />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            {durationInput.options?.map(
                                                                (
                                                                    option,
                                                                    optIndex,
                                                                ) => (
                                                                    <SelectItem
                                                                        key={
                                                                            optIndex
                                                                        }
                                                                        value={
                                                                            option
                                                                        }
                                                                    >
                                                                        {option}
                                                                    </SelectItem>
                                                                ),
                                                            )}
                                                        </SelectContent>

                                                        <span className="mt-1 text-sm text-red-500">
                                                            {
                                                                errors[
                                                                    durationInput.registerName as keyof RegulatorsSettingsSchema
                                                                ]?.message
                                                            }{' '}
                                                        </span>
                                                    </Select>
                                                </div>
                                            </>
                                        ),
                                    )}
                                </div>
                            </>
                        );
                    }

                    // Skip rendering durationType individually to avoid duplication
                    if (input.id === 'durationType') {
                        return null;
                    }

                    if (input.type === 'toggle') {
                        return (
                            <div key={index} className="flex flex-col">
                                <span className="mb-2 text-sm font-medium text-gray-900">
                                    Renewable
                                </span>
                                <label className="inline-flex cursor-pointer items-center">
                                    <input
                                        type="checkbox"
                                        value=""
                                        className="peer sr-only"
                                        {...register(
                                            input.registerName as keyof RegulatorsSettingsSchema,
                                        )}
                                    />
                                    <div className="peer relative h-5 w-9 rounded-full bg-gray-200 after:absolute after:start-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-blue-600 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:border-gray-600 dark:bg-gray-700 dark:peer-focus:ring-blue-800 rtl:peer-checked:after:-translate-x-full"></div>
                                </label>
                                <div className="mt-3 flex items-center gap-2">
                                    <CircleAlert
                                        size={15}
                                        className="color-[#667085]"
                                    />
                                    <span className="text-xs font-light text-gray-500">
                                        Enable license renewability for
                                        licensees.
                                    </span>
                                </div>
                            </div>
                        );
                    }

                    return (
                        <FormInputComponent
                            key={index}
                            id={input.id}
                            label={input.label}
                            placeholder={input.placeholder}
                            type={input.type as any}
                            error={
                                errors[
                                    input.registerName as keyof RegulatorsSettingsSchema
                                ]?.message
                            }
                            {...register(
                                input.registerName as keyof RegulatorsSettingsSchema,
                            )}
                        />
                    );
                })}

                <DialogFooter>
                    <div className="mt-4 flex w-full justify-end">
                        <Button
                            disabled={isSubmitting}
                            type="submit"
                            variant={'submit'}
                        >
                            <span>
                                {singleLicenseData ? 'Update' : 'Add'} License
                            </span>
                        </Button>
                    </div>
                </DialogFooter>
            </form>
        </DialogHeader>
    );
};

export default ModalContent;
