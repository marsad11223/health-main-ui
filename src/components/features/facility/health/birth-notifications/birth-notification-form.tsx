import { Button } from '@/components/ui/button';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    BirthNotification,
    birthNotificationSchema,
    NATURES_OF_BIRTH,
    ON_BEHALF_OF,
    SEX,
    TYPES_OF_BIRTH,
} from './birth-notification-schemas';
import { Loader2 } from 'lucide-react';
import FormInputComponent from '@/components/ui/form-input-component';
import { cn } from '@/lib/utils';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

interface BirthNotificationFormProps {
    data?: BirthNotification;
    handler: SubmitHandler<Partial<BirthNotification>>;
    submitButtonText?: string;
    cancelButtonText?: string;
    onCancel?: () => void;
    readOnly?: boolean;
    className?: string;
    onOpenChange: (open: boolean) => void;
}
export function BirthNotificationForm({
    data,
    handler,
    submitButtonText = 'Save',
    readOnly,
    className,
    onCancel,
    onOpenChange,
    cancelButtonText = 'Close',
}: BirthNotificationFormProps) {
    const form = useForm<BirthNotification>({
        resolver: zodResolver(birthNotificationSchema),
        defaultValues: {
            ...data,
            typeOfBirth: data?.typeOfBirth || 'Single',
            natureOfBirth: data?.natureOfBirth || 'Born Alive',
            certifiedData: data?.certifiedData || true,
            onBehalfOf: data?.onBehalfOf || 'Father',
        },
    });

    const {
        register,
        formState: { isSubmitting, errors },
    } = form;
    const onSubmit = (data: any) => {
        console.log('data', data);
        if (handler) {
            handler(data);
        }
        onOpenChange(false);
    };
    return (
        <form
            onSubmit={form.handleSubmit(onSubmit)}
            className={cn('space-y-4 text-left', className)}
        >
            <div className="grid grid-cols-1 gap-x-3 gap-y-4 p-2 sm:grid-cols-2 sm:p-4">
                <FormInputComponent
                    disabled={readOnly}
                    id="firstName"
                    type="text"
                    label="Child's First Name"
                    placeholder="Child's First Name"
                    {...register('firstName')}
                    error={errors.firstName?.message}
                />

                <FormInputComponent
                    disabled={readOnly}
                    id="surname"
                    type="text"
                    label="Child's Surname"
                    placeholder="Child's Surname"
                    {...register('surname')}
                    error={errors.surname?.message}
                />

                <FormInputComponent
                    disabled={readOnly}
                    id="middleName"
                    type="text"
                    label="Child's  Middle Name"
                    placeholder="Child's  Middle Name"
                    {...register('middleName')}
                    error={errors.middleName?.message}
                />

                <FormInputComponent
                    disabled={readOnly}
                    id="otherName"
                    type="tel"
                    label="Other Names"
                    placeholder="Other Names"
                    {...register('otherName')}
                    error={errors.otherName?.message}
                />

                <div className="col-span-full">
                    <FormInputComponent
                        disabled={readOnly}
                        className="col-span-full"
                        id="dateOfBirth"
                        type="date"
                        label="Date Of Birth"
                        placeholder="Date Of Birth"
                        {...register('dateOfBirth')}
                        error={errors.dateOfBirth?.message}
                    />
                </div>

                <div className="col-span-full flex flex-col space-y-2">
                    <Label>Child&apos;s Sex</Label>
                    <RadioGroup
                        {...register('sex')}
                        className="flex items-center space-x-2"
                        onValueChange={(val) =>
                            form.setValue('sex', val as any)
                        }
                        defaultValue={data?.sex ?? 'Male'}
                    >
                        {SEX.map((sex) => (
                            <div
                                key={sex}
                                className="flex items-center space-x-2"
                            >
                                <RadioGroupItem value={sex} id={`sex-${sex}`} />
                                <Label htmlFor={`sex-${sex}`}>{sex}</Label>
                            </div>
                        ))}
                    </RadioGroup>
                    <span className="clear-both block w-full text-sm text-red-500">
                        {errors.sex?.message}
                    </span>
                </div>
                <div className="col-span-full flex flex-col space-y-2">
                    <Label>Type Of Birth</Label>
                    <RadioGroup
                        {...register('typeOfBirth')}
                        className="cols-span-full flex items-center space-x-2"
                        onValueChange={(val) =>
                            form.setValue('typeOfBirth', val as any)
                        }
                        defaultValue={data?.typeOfBirth || 'Single'}
                    >
                        {TYPES_OF_BIRTH.map((item) => (
                            <div
                                key={item}
                                className="flex items-center space-x-2"
                            >
                                <RadioGroupItem
                                    value={item}
                                    id={`item-${item}`}
                                />
                                <Label htmlFor={`item-${item}`}>{item}</Label>
                            </div>
                        ))}
                    </RadioGroup>
                    <span className="clear-both block w-full text-sm text-red-500">
                        {errors.typeOfBirth?.message}
                    </span>
                    <FormInputComponent
                        disabled={form.watch('typeOfBirth') !== 'Other'}
                        className="col-span-full"
                        id="typeOfBirthOther"
                        type="text"
                        placeholder="Specify if chosen Other"
                        {...register('typeOfBirthOther')}
                        error={errors.typeOfBirthOther?.message}
                    />
                </div>

                <div className="col-span-full flex flex-col space-y-2">
                    <Label>Nature Of Birth</Label>
                    <RadioGroup
                        {...register('natureOfBirth')}
                        className="cols-span-full flex items-center space-x-2"
                        onValueChange={(val) =>
                            form.setValue('natureOfBirth', val as any)
                        }
                        defaultValue={data?.natureOfBirth || 'Born Alive'}
                    >
                        {NATURES_OF_BIRTH.map((item) => (
                            <div
                                key={item}
                                className="flex items-center space-x-2"
                            >
                                <RadioGroupItem
                                    value={item}
                                    id={`item-${item}`}
                                />
                                <Label htmlFor={item}>{item}</Label>
                            </div>
                        ))}
                    </RadioGroup>

                    <span className="clear-both block w-full text-sm text-red-500">
                        {errors.natureOfBirth?.message}
                    </span>
                </div>
                <div className="col-span-full">
                    <FormInputComponent
                        disabled={readOnly}
                        className="col-span-full"
                        id="placeOfBirth"
                        type="text"
                        label="Place of Birth (Sub-Location/Town/Health Institution)"
                        placeholder="Makueni County Hospital"
                        {...register('placeOfBirth')}
                        error={errors.placeOfBirth?.message}
                    />
                </div>

                <FormInputComponent
                    disabled={readOnly}
                    id="motherFirstName"
                    type="text"
                    label="Mother's First Name"
                    placeholder="Mother's First Name"
                    {...register('motherFirstName')}
                    error={errors.motherFirstName?.message}
                />

                <FormInputComponent
                    disabled={readOnly}
                    id="motherLastName"
                    type="text"
                    label="Mother's Last Name"
                    placeholder="Mother's Last Name"
                    {...register('motherLastName')}
                    error={errors.motherLastName?.message}
                />

                <div className="col-span-full flex flex-col space-y-2">
                    <Label>Birth Notification on behalf by:</Label>
                    <RadioGroup
                        {...register('onBehalfOf')}
                        className="cols-span-full flex items-center space-x-2"
                        onValueChange={(val) =>
                            form.setValue('onBehalfOf', val as any)
                        }
                        defaultValue={data?.onBehalfOf ?? 'Father'}
                    >
                        {ON_BEHALF_OF.map((item) => (
                            <div
                                key={item}
                                className="flex items-center space-x-2"
                            >
                                <RadioGroupItem
                                    value={item}
                                    id={`item-${item}`}
                                />
                                <Label htmlFor={item}>{item}</Label>
                            </div>
                        ))}
                    </RadioGroup>
                    <span className="clear-both block w-full text-sm text-red-500">
                        {errors.onBehalfOf?.message}
                    </span>
                </div>
                <div className="col-span-full">
                    <FormInputComponent
                        disabled={readOnly}
                        id="idNumber"
                        type="number"
                        label="ID Number"
                        placeholder="ID Number"
                        {...register('idNumber')}
                        error={errors.idNumber?.message}
                    />
                </div>
            </div>

            <div className="flex w-full items-center justify-between gap-4">
                {cancelButtonText && onCancel && (
                    <Button
                        type="button"
                        variant={'outline'}
                        disabled={isSubmitting}
                        className="w-max"
                        onClick={() => onCancel()}
                    >
                        <span>{cancelButtonText ?? 'Cancel'}</span>
                    </Button>
                )}
                {submitButtonText && (
                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-max"
                    >
                        {isSubmitting && (
                            <Loader2 className="size-5 animate-spin" />
                        )}
                        <span>{submitButtonText}</span>
                    </Button>
                )}
            </div>
        </form>
    );
}
