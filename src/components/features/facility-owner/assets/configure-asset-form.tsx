'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectTrigger,
    SelectContent,
    SelectItem,
    SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import {
    ConfigureAssetFormType,
    configureAssetFormSchema,
} from '@/lib/constants/schema';

import { Loader } from 'lucide-react';
import { toast } from 'sonner';
import {
    useCreateAssetMutation,
    useUpdateAssetMutation,
} from '@/store/api-slices/facility-owner/assets/assets-api';
import { useEffect } from 'react';

export function ConfigureAssetForm({
    onOpenChange,
    data,
}: {
    onOpenChange?: (open?: boolean) => void;
    data?: ConfigureAssetFormType;
}) {
    const [createAsset, { isLoading }] = useCreateAssetMutation();
    const [updateAssets, { isLoading: updateLoading }] =
        useUpdateAssetMutation();

    const form = useForm<ConfigureAssetFormType>({
        resolver: zodResolver(configureAssetFormSchema),
        defaultValues: {
            assetCategory: data?.assetCategory || '',
            equipmentType: data?.equipmentType || '',
            purchaseDate: data?.purchaseDate || '',
            purchasePrice: data?.purchasePrice || '',
            serialNumber: data?.serialNumber || '',
            equipmentName: data?.equipmentName || '',
            model: data?.model || '',
            manufacturer: data?.manufacturer || '',
            brand: data?.brand || '',
            purpose: data?.purpose || '',
            assignFacility: data?.assignFacility || '',
            maintenanceRequired: data?.maintenanceRequired || '',
            activatePay: data?.activatePay || '',
            depreciation: data?.depreciation || '',
            notes: data?.notes || '',
            maintenanceType: data?.maintenanceType || '',
            frequency: data?.frequency || '',
            reminder: data?.reminder || '',
            utilizationType: data?.utilizationType || '',
            duration: data?.duration || '',
            rate: data?.rate || '',
            depreciationRate: data?.depreciationRate || '',
            lifeSpan: data?.lifeSpan || '',
            salvageValue: data?.salvageValue || '',
        },
    });

    async function onSubmit(values: ConfigureAssetFormType) {
        const res = data
            ? await updateAssets(values)
            : await createAsset(values);
        console.log(res, 'res');

        if (res?.data && res.data.success) {
            toast.success(
                data
                    ? 'Asset updated successfully!'
                    : 'Asset created successfully!',
            );
            if (onOpenChange) onOpenChange(false);
            form.reset();
        } else {
            toast.error('Failed to create asset');
        }
    }

    useEffect(() => {
        if (data) {
            form.reset({
                assetCategory: data.assetCategory || '',
                equipmentType: data.equipmentType || '',
                purchaseDate: data.purchaseDate || '',
                purchasePrice: data.purchasePrice || '',
                serialNumber: data.serialNumber || '',
                equipmentName: data.equipmentName || '',
                model: data.model || '',
                manufacturer: data.manufacturer || '',
                brand: data.brand || '',
                purpose: data.purpose || '',
                assignFacility: data.assignFacility || '',
                maintenanceRequired: data.maintenanceRequired || '',
                activatePay: data.activatePay || '',
                depreciation: data.depreciation || '',
                notes: data.notes || '',
                maintenanceType: data.maintenanceType || '',
                frequency: data.frequency || '',
                reminder: data.reminder || '',
                utilizationType: data.utilizationType || '',
                duration: data.duration || '',
                rate: data.rate || '',
                depreciationRate: data.depreciationRate || '',
                lifeSpan: data.lifeSpan || '',
                salvageValue: data.salvageValue || '',
            });
        }
    }, [data, form]);

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                {/* Asset Category */}

                <div className="mb-4 rounded border border-gray-100 p-2 sm:p-4">
                    <h2 className="text-lg font-semibold">Assets Details*</h2>
                    <p className="text-sm text-gray-600">
                        Please Provide the details of the asset below
                    </p>
                    <div className="mt-3 grid gap-2 sm:gap-4 md:grid-cols-2">
                        <FormField
                            control={form.control}
                            name="assetCategory"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Asset Category
                                    </FormLabel>
                                    <Select
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select Category" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="Medical Equipment">
                                                Medical Equipment
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Equipment Type */}
                        <FormField
                            control={form.control}
                            name="equipmentType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Equipment Type
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="e.g. Diagnostic Imaging Equipment"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Date of Purchase */}
                        <FormField
                            control={form.control}
                            name="purchaseDate"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Date of Purchase
                                    </FormLabel>
                                    <FormControl>
                                        <Input type="date" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Asset Purchase Price */}
                        <FormField
                            control={form.control}
                            name="purchasePrice"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Asset Purchase Price
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Ksh.100000"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Serial Number */}
                        <FormField
                            control={form.control}
                            name="serialNumber"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Serial Number
                                    </FormLabel>
                                    <FormControl>
                                        <Input {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Equipment Name */}
                        <FormField
                            control={form.control}
                            name="equipmentName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Equipment Name
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="MRI Scanner"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Model */}
                        <FormField
                            control={form.control}
                            name="model"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Model</FormLabel>
                                    <FormControl className="text-gray-700">
                                        <Input
                                            placeholder="e.g. Siemens 1.5T"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Manufacturer */}
                        <FormField
                            control={form.control}
                            name="manufacturer"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Manufacturer
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="e.g. Siemens"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Brand/Make */}
                        <FormField
                            control={form.control}
                            name="brand"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Brand/Make
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="e.g. Siemens"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Purpose */}
                        <FormField
                            control={form.control}
                            name="purpose"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Purpose
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="e.g. Diagnostic Imaging"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Assign to Facility */}
                        <FormField
                            control={form.control}
                            name="assignFacility"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Assign To Facility
                                    </FormLabel>
                                    <Select
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select Facility" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="Nairobi">
                                                Nairobi
                                            </SelectItem>
                                            <SelectItem value="Mombasa">
                                                Mombasa
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <div className="mt-2 grid gap-4 md:grid-cols-2">
                        {/* Maintenance Required */}
                        <FormField
                            control={form.control}
                            name="maintenanceRequired"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Maintenance Required
                                    </FormLabel>
                                    <Select
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select Option" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="Yes">
                                                Yes
                                            </SelectItem>
                                            <SelectItem value="No">
                                                No
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Activate Pay for Service */}
                        <FormField
                            control={form.control}
                            name="activatePay"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Activate Pay for Service
                                    </FormLabel>
                                    <Select
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select Option" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="Yes">
                                                Yes
                                            </SelectItem>
                                            <SelectItem value="No">
                                                No
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Depreciation */}
                        <FormField
                            control={form.control}
                            name="depreciation"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Configure Depreciation
                                    </FormLabel>
                                    <Select
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select Option" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="Yes">
                                                Yes
                                            </SelectItem>
                                            <SelectItem value="No">
                                                No
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                <div className="mb-4 rounded border border-gray-100 p-2 sm:p-4">
                    <h2 className="text-lg font-semibold">
                        Add New Maintenance Schedule{' '}
                    </h2>
                    <p className="mb-4 text-sm text-gray-600">
                        Please Provide the details necessary maintenance details
                        below
                    </p>

                    <div className="">
                        <div className="grid gap-2 sm:gap-4 md:grid-cols-2">
                            <FormField
                                control={form.control}
                                name="maintenanceType"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-700">
                                            Select Maintenance Type
                                        </FormLabel>
                                        <Select
                                            onValueChange={field.onChange}
                                            defaultValue={field.value}
                                        >
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select Option" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="Perventive">
                                                    Perventive
                                                </SelectItem>
                                                <SelectItem value="Perdictive">
                                                    Perdictive
                                                </SelectItem>
                                                <SelectItem value="Routine">
                                                    Routine
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="frequency"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-700">
                                            Frequency
                                        </FormLabel>
                                        <Select
                                            onValueChange={field.onChange}
                                            defaultValue={field.value}
                                        >
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select Option" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="Monthly">
                                                    Monthly
                                                </SelectItem>
                                                <SelectItem value="Yearly">
                                                    Yearly
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="reminder"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-700">
                                            Notification Reminder
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="e.g. 2 days before"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="notes"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Notes
                                    </FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g. " {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                <div className="mb-4 mt-4 rounded border border-gray-100 p-2 sm:p-4">
                    <h2 className="text-lg font-semibold">
                        Configure Pay Form Service settings
                    </h2>
                    <p className="mb-4 text-sm text-gray-600">
                        Please provide the required details to set up Pay For
                        Service configurations accurately.
                    </p>

                    <div className="grid gap-2 sm:gap-4 md:grid-cols-2">
                        <FormField
                            control={form.control}
                            name="utilizationType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Select Utilization Type
                                    </FormLabel>
                                    <Select
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select Option" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="billing_duration">
                                                Billing by Duration
                                            </SelectItem>
                                            <SelectItem value="pay_per_use">
                                                Pay Per Use
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="duration"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Select Duration *
                                    </FormLabel>
                                    <Select
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select Option" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="monthly">
                                                Monthly
                                            </SelectItem>
                                            <SelectItem value="quarterly">
                                                Quarterly
                                            </SelectItem>
                                            <SelectItem value="yearly">
                                                Yearly
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="rate"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Rate
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="e.g. ksh. 12000"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                <div className="mb-4 mt-4 rounded border border-gray-100 p-2 sm:p-4">
                    <h2 className="text-lg font-semibold">
                        Configure Depreciation Rates
                    </h2>
                    <p className="mb-4 text-sm text-gray-600">
                        Please provide the necessary details to accurately
                        configure the depreciation rates.
                    </p>

                    <div className="grid gap-2 sm:gap-4 md:grid-cols-2">
                        <FormField
                            control={form.control}
                            name="depreciationRate"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Depreciation Rate(% per Year)
                                    </FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g. " {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="lifeSpan"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Life Span(Years)
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="e.g. 5 "
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="salvageValue"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700">
                                        Salvage Value (KSH)
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="e.g. ksh. 12000"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                {/* Submit Button */}
                <div className="mt-6 flex items-center justify-between">
                    <Button
                        variant={'outline'}
                        onClick={() => onOpenChange && onOpenChange(false)}
                        type="button"
                        size={'lg'}
                    >
                        Back
                    </Button>

                    <Button size={'lg'} type="submit">
                        {isLoading || updateLoading ? <Loader /> : 'Save'}
                    </Button>
                </div>
            </form>
        </Form>
    );
}
