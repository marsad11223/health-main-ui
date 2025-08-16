// components/HealthProForm.tsx
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
    ProfessionalBioFormValues,
    ProfessionalsPersonalBio,
} from '@/lib/constants/schema';
import { useEffect } from 'react';

interface HealthProFormProps {
    defaultValues?: Partial<ProfessionalBioFormValues>;
    onSubmit: (values: ProfessionalBioFormValues) => void;
    setOpen?: (open: boolean) => void;
    isEditable?: boolean;
}

export function HealthProForm({
    defaultValues,
    onSubmit,
    setOpen,
    isEditable = false,
}: HealthProFormProps) {
    // Initialize the form with default values
    const form = useForm<ProfessionalBioFormValues>({
        resolver: zodResolver(ProfessionalsPersonalBio),
        defaultValues: defaultValues || {
            name: '',
            address: '',
            email: '',
            phone: '',
            idNumber: '',
            country: '',
            nationality: '',
            county: '',
            category: '',
            expertise: '',
            degree: '',
            institution: '',
            workplace: '',
            experience: '',
        },
    });
    const {
        formState: { errors },
    } = form;

    useEffect(() => {
        // Reset form values when defaultValues change
        if (defaultValues) {
            form.reset({
                ...defaultValues,
            });
        }
    }, [defaultValues, form]);

    // Handle form submission
    function handleSubmit(values: ProfessionalBioFormValues) {
        onSubmit(values);
    }

    return (
        <div className="w-full max-w-4xl rounded-lg bg-white p-4 shadow-md md:px-8 md:py-4">
            {/* Title */}
            <h2 className="mb-4 text-center text-base font-semibold text-gray-700 md:text-xl">
                {!isEditable && 'Please Confirm your Details Below'}
            </h2>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(handleSubmit)}
                    className="rounded-lg border border-gray-200 p-4"
                >
                    {/* Personal Details Section */}
                    <div className="mb-2 rounded-lg border border-gray-200 p-3">
                        <h3 className="text-lg font-medium">
                            Personal Details
                        </h3>
                        <p className="mb-5 text-sm text-gray-500">
                            See Facility Owner Personal details below
                        </p>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Name
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Full Name"
                                                {...field}
                                                disabled={!isEditable}
                                                name="name"
                                                error={errors.name?.message}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="address"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Address
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Street Name, City, Country"
                                                {...field}
                                                disabled={!isEditable}
                                                name="address"
                                                error={errors.address?.message}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Email address
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                type="email"
                                                placeholder="email@example.com"
                                                {...field}
                                                disabled={!isEditable}
                                                name="email"
                                                error={errors.email?.message}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="phone"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Phone Number
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="e.g. 0712345678"
                                                {...field}
                                                disabled={!isEditable}
                                                name="phone"
                                                error={errors.phone?.message}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="idNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            ID No
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="ID Number"
                                                {...field}
                                                disabled={!isEditable}
                                                name="idNumber"
                                                error={errors.idNumber?.message}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="country"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Country of Residence
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Country"
                                                {...field}
                                                disabled={!isEditable}
                                                name="country"
                                                error={errors.country?.message}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="nationality"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Nationality
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Nationality"
                                                {...field}
                                                disabled={!isEditable}
                                                name="nationality"
                                                error={
                                                    errors.nationality?.message
                                                }
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="county"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            County
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="County"
                                                {...field}
                                                disabled={!isEditable}
                                                name="county"
                                                error={errors.county?.message}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>

                    {/* Professional Details Section */}
                    <div className="rounded-lg border border-gray-200 p-3">
                        <h3 className="text-lg font-medium">
                            Professional Details
                        </h3>
                        <p className="mb-4 text-sm text-gray-500">
                            See Facility Owner Professional details below
                        </p>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <FormField
                                control={form.control}
                                name="category"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Category of Practice
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="e.g. Clinical Officer"
                                                {...field}
                                                disabled={!isEditable}
                                                name="category"
                                                error={errors.category?.message}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="expertise"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Areas of Expertise
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="e.g. General Practice"
                                                {...field}
                                                disabled={!isEditable}
                                                name="expertise"
                                                error={
                                                    errors.expertise?.message
                                                }
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="degree"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Degree
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="e.g. MBCHB from UON"
                                                {...field}
                                                disabled={!isEditable}
                                                name="degree"
                                                error={errors.degree?.message}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="institution"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Institute of graduation
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="e.g. Kenya Medical Training College"
                                                {...field}
                                                disabled={!isEditable}
                                                name="institution"
                                                error={
                                                    errors.institution?.message
                                                }
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="workplace"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Current Place of Practice
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="e.g. Kenyatta National Hospital"
                                                {...field}
                                                disabled={!isEditable}
                                                name="workplace"
                                                error={
                                                    errors.workplace?.message
                                                }
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="experience"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-500">
                                            Work Experience
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="e.g. January 2019 - Present, 5 yrs"
                                                {...field}
                                                disabled={!isEditable}
                                                name="experience"
                                                error={
                                                    errors.experience?.message
                                                }
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>

                    {/* Form Actions */}
                    <div
                        className={`j flex pt-4 ${!isEditable ? 'justify-between' : 'justify-end'}`}
                    >
                        {!isEditable && (
                            <Button
                                onClick={() => setOpen && setOpen(true)}
                                type="button"
                                variant="outline"
                                size={'lg'}
                            >
                                Edit
                            </Button>
                        )}

                        <Button
                            type="submit"
                            size={'lg'}
                            disabled={!isEditable}
                        >
                            Confirm
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    );
}
