'use client';

import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, UseFormReturn } from 'react-hook-form';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useEffect } from 'react';

const formSchema = z.object({
    county: z.string().min(1, 'County is required'),
    subCounty: z.string().min(1, 'Sub County is required'),
    ward: z.string().min(1, 'Ward is required'),
    constituency: z.string().min(1, 'Constituency is required'),
    phoneNumber: z.string().min(1, 'Phone Number is required'),
    emailAddress: z.string().email('Invalid email address'),
    physicalAddress: z.string().min(1, 'Physical Address is required'),
    parentHealthFacility: z
        .string()
        .min(1, 'Parent Health Facility is required'),
    industry: z.string().min(1, 'Industry is required'),
    numberOfBeds: z
        .string()
        .min(0, 'Number of Beds must be a non-negative number'),
    maximumBedAllocation: z
        .string()
        .min(0, 'Maximum Bed Allocation must be a non-negative number'),
    numberOfCots: z
        .string()
        .min(0, 'Number of Cots must be a non-negative number'),
    openWholeDay: z.string().min(1, 'Open Whole Day is required'),
    openPublicHoliday: z.string().min(1, 'Open Public Holiday is required'),
    openWeekends: z.string().min(1, 'Open Weekends is required'),
    openLateNight: z.string().min(1, 'Open Late Night is required'),
    isContainer: z.string().min(1, 'Is Container is required'),
    isGroup: z.string().min(1, 'Is Group is required'),
    latitude: z.string().min(1, 'Latitude is required'),
    longitude: z.string().min(1, 'Longitude is required'),
    altitude: z.string().min(1, 'Altitude is required'),
    accuracy: z.string().min(1, 'Accuracy is required'),
    pcn: z.string(),
    recommendedPerimeterKm: z
        .string()
        .min(1, 'Recommended Perimeter Km is required'),
    area: z.string().min(1, 'Area is required'),
    areaUOM: z.string(),
    admissionType: z.string().min(1, 'Admission Type is required'),
});

export type AddFacilityStep2FormValues = z.infer<typeof formSchema>;

type Props = {
    // eslint-disable-next-line no-unused-vars
    getHookForm: (form: UseFormReturn<AddFacilityStep2FormValues>) => void;
};
export function AddFacilityStep2({ getHookForm }: Props) {
    // 1. Define your form.
    const form = useForm<AddFacilityStep2FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            county: '',
            subCounty: '',
            ward: '',
            constituency: '',
            phoneNumber: '',
            emailAddress: '',
            physicalAddress: '',
            parentHealthFacility: '',
            industry: '',
            numberOfBeds: '',
            maximumBedAllocation: '',
            numberOfCots: '',
            openWholeDay: '',
            openPublicHoliday: '',
            openWeekends: '',
            openLateNight: '',
            isContainer: '',
            isGroup: '',
            latitude: '',
            longitude: '',
            altitude: '',
            accuracy: '',
            pcn: '',
            recommendedPerimeterKm: '',
            area: '',
            areaUOM: '',
            admissionType: '',
        },
    });

    useEffect(() => {
        // Pass the form to the parent component.
        getHookForm(form);
    }, [form, getHookForm]);

    // 2. Define a submit handler.
    function onSubmit(values: AddFacilityStep2FormValues) {
        // Do something with the form values.
        // ✅ This will be type-safe and validated.
        console.log(values);
    }

    return (
        <div className="rounded-lg border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-gray-900">
                Additional Facility Details*
            </h3>
            <p className="mb-4 text-sm text-gray-400">
                Please provide additional facility&apos;s details below
            </p>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="grid grid-cols-1 gap-4 md:grid-cols-2"
                >
                    {/* loop form values */}
                    {/* Will replace this loop with individual items in future maybe.
                        This loop is because there weren't data types defined for these inputs in figma.
                        So everything is plain text for now.
                    */}
                    {Object.keys(form.formState.defaultValues ?? {}).map(
                        (key) => {
                            return (
                                <FormField
                                    key={key}
                                    control={form.control}
                                    name={
                                        key as keyof z.infer<typeof formSchema>
                                    }
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                {key
                                                    .replace(/([A-Z])/g, ' $1')
                                                    .replace(/^./, (str) =>
                                                        str.toUpperCase(),
                                                    )}
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder={`Enter ${key}`}
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            );
                        },
                    )}
                </form>
            </Form>
        </div>
    );
}
