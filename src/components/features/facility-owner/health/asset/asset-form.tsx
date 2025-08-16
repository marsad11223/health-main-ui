import { Button } from '@/components/ui/button';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Asset, assetSchema } from './asset-schemas';
import { Loader2 } from 'lucide-react';
import FormInputComponent from '@/components/ui/form-input-component';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

export function AssetForm({
    asset,
    submitButtonText = 'Save',
    onOpenChange,
}: {
    asset?: Asset;
    submitButtonText?: string;
    onOpenChange?: (open: boolean) => void;
}) {
    const form = useForm<Asset>({
        resolver: zodResolver(assetSchema),
        defaultValues: { ...asset },
    });

    const {
        register,
        formState: { isSubmitting, errors },
    } = form;

    console.log(asset, 'asset');

    const facilities = [
        'Machakos County Hospital',
        'Nairobi Health Center',
        'Kisumu General Hospital',
    ];
    const healthPartners = [
        'Dr. John Doe',
        'Dr. Jane Smith',
        'Dr. Alan Walker',
    ];

    const onSubmit = (data: Asset) => {
        console.log(' data:', data);
        if (onOpenChange) {
            onOpenChange(false);
        }
    };
    return (
        <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="mx-3 space-y-4 text-left"
        >
            <FormInputComponent
                id="equipmentType"
                type="text"
                label="Equipment Type"
                placeholder="Equipment Type"
                {...register('equipmentType')}
                error={errors.equipmentType?.message}
                labelClasses="mb-2 block text-sm font-medium"
            />

            <div className="flex justify-between gap-4">
                <FormInputComponent
                    required={true}
                    id="startDate"
                    type="date"
                    label="Date of Purchase"
                    {...register('startDate')}
                    error={errors.startDate?.message}
                    labelClasses="mb-2 block text-sm font-medium"
                />
                <FormInputComponent
                    id="serialNumber"
                    type="text"
                    label="Serial Number"
                    placeholder="Equipment Type"
                    {...register('serialNumber')}
                    error={errors.serialNumber?.message}
                    labelClasses="mb-2 block text-sm font-medium"
                />
            </div>

            <FormInputComponent
                id="equipmentName"
                type="text"
                label="Equipment Name"
                placeholder="Equipment Name"
                {...register('equipmentName')}
                error={errors.equipmentName?.message}
                labelClasses="mb-2 block text-sm font-medium"
            />

            <FormInputComponent
                id="model"
                type="text"
                label="Model"
                placeholder="Model"
                {...register('model')}
                error={errors.model?.message}
                labelClasses="mb-2 block text-sm font-medium"
            />

            <FormInputComponent
                id="equipmentMake"
                type="text"
                label="Equipment Make"
                placeholder="Equipment Make"
                {...register('equipmentMake')}
                error={errors.equipmentMake?.message}
                labelClasses="mb-2 block text-sm font-medium"
            />

            <FormInputComponent
                id="manufacturer"
                type="text"
                label="Manufacturer"
                placeholder="Manufacturer"
                {...register('manufacturer')}
                error={errors.manufacturer?.message}
                labelClasses="mb-2 block text-sm font-medium"
            />

            <FormInputComponent
                id="purpose"
                type="text"
                label="Equipment Purpose"
                placeholder="Add Purpose of Asset"
                {...register('purpose')}
                error={errors.manufacturer?.message}
                labelClasses="mb-2 block text-sm font-medium"
            />

            <div className="flex justify-between gap-4">
                <FormInputComponent
                    id="utilizationType"
                    type="text"
                    label="Utilization Type"
                    placeholder="e.g Daily, Weekly, Monthly"
                    {...register('utilizationType')}
                    error={errors.utilizationType?.message}
                    labelClasses="mb-2 block text-sm font-medium"
                />
                <FormInputComponent
                    id="utilizationRate"
                    type="text"
                    label="Unitization Rate"
                    placeholder="e.g Daily, Weekly, Monthly"
                    {...register('utilizationRate')}
                    error={errors.utilizationRate?.message}
                    labelClasses="mb-2 block text-sm font-medium"
                />
            </div>

            <div className="mb-4">
                <label className="mb-2 block text-sm font-medium">
                    Assign To Facility
                </label>
                <Controller
                    control={form.control}
                    name="facility"
                    render={({ field }) => (
                        <Select
                            onValueChange={field.onChange}
                            value={field.value}
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select a facility" />
                            </SelectTrigger>
                            <SelectContent>
                                {facilities.map((item) => (
                                    <SelectItem key={item} value={item}>
                                        {item}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    )}
                />
                {errors.facility?.message && (
                    <p className="text-sm text-red-500">
                        {errors.facility.message}
                    </p>
                )}
            </div>

            <div className="mb-4">
                <label className="mb-2 block text-sm font-medium">
                    Assign To Health Professional/Community Health Partner
                </label>
                <Controller
                    control={form.control}
                    name="healthPartner"
                    render={({ field }) => (
                        <Select
                            onValueChange={field.onChange}
                            value={field.value}
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select a health partner" />
                            </SelectTrigger>
                            <SelectContent>
                                {healthPartners.map((partner) => (
                                    <SelectItem key={partner} value={partner}>
                                        {partner}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    )}
                />
                {errors.healthPartner?.message && (
                    <p className="text-sm text-red-500">
                        {errors.healthPartner.message}
                    </p>
                )}
            </div>

            <div className="flex items-center justify-between">
                <Button
                    type="button"
                    onClick={() => onOpenChange && onOpenChange(false)}
                    variant={'outline'}
                    size={'lg'}
                >
                    <span>Cancel</span>
                </Button>

                <Button type="submit" disabled={isSubmitting} size={'lg'}>
                    {isSubmitting && (
                        <Loader2 className="size-5 animate-spin" />
                    )}
                    <span>{submitButtonText ?? 'Save'}</span>
                </Button>
            </div>
        </form>
    );
}
