'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import {
    CHPBankForm,
    ContactsTypes,
    DepartmentsForm,
    getFormSchema,
    ServiceOffered as ServiceOfferedTypes,
    ServicePointsForm,
} from '@/lib/constants/schema';

import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';

import { z } from 'zod';
import Banks from './banks/banks';
import Department from './departments/department';
import Service from './service/service';
import Contacts from './contacts/contacts';
import ServiceOffered from './service-offered/service-offered';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { useCreateNewFacilityMutation } from '@/store/api-slices/facility-owner/health/facility-api';
import AdditionalFacilityDetails from './additional-facility-details';

export type FieldType = 'text' | 'select' | 'password' | 'email';

export interface FieldConfig {
    name: string;
    label: string;
    type: string;
    icon?: React.ElementType;
    options?: { label: string; value: string }[];
}

export interface FieldConfig {
    name: string;
    label: string;
    type: string;
    icon?: React.ElementType;
    options?: { label: string; value: string }[];
}

export default function FacilitiesAddForm({
    onOpenChange,
    facilityType = 'public',
}: {
    onOpenChange: (open: boolean) => void;
    facilityType?: 'private' | 'public';
}) {
    // Define form state (useForm is in the parent)
    const formSchema = getFormSchema(facilityType);
    type FormValues = z.infer<typeof formSchema>;

    const [createNewFacility, { isLoading }] = useCreateNewFacilityMutation();

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            regions: '',
            county: '',
            subCounty: '',
            town: '',
            postalAddress: '',
            physicalAddress: '',
            facilityAgent: '',
            applicantName: '',
            applicantId: '',
            userPhone: '',
            userEmail: '',
            last_modified: '',
            BedCapacity: '',
            AdministerName: '',
            administerEmail: '',
            administerPhone: '',
            administerId: '',
            banks: [] as CHPBankForm[],
            services: [] as ServicePointsForm[],
            departments: [] as DepartmentsForm[],
            serviceOffered: [] as ServiceOfferedTypes[],
            contacts: [] as ContactsTypes[],
        },
    });

    const {
        formState: { errors },
    } = form;

    const onSubmit = async (data: FormValues) => {
        console.log('Form Data:', data);
        const res = await createNewFacility(data as any); // will use correct type with apis

        if (res?.data?.success) {
            toast.success('Facility created successfully');
            // onOpenChange(false);
        } else {
            toast.error('Facility creation failed');
        }
    };

    // Submit Handler
    // async function handleSubmit(data: any) {
    //     const res = await createNewFacility(data);

    //     if (res?.data?.success) {
    //         toast.success('Facility created successfully');
    //         onOpenChange(false);
    //     } else {
    //         toast.error('Facility creation failed');
    //     }
    // }

    return (
        <>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-4"
                >
                    {/* Location Fields */}
                    <AdditionalFacilityDetails
                        form={form}
                        facilityType={facilityType}
                    />

                    <div>
                        <h2 className="text-sm font-semibold text-gray-500">
                            Administration Contact Information*
                        </h2>
                        <div className="grid grid-cols-1 gap-4 rounded-lg border border-gray-200 p-4 md:grid-cols-2">
                            <FormField
                                control={form.control}
                                name="AdministerName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-800">
                                            Administer Name
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter Administer Name"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="administerEmail"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-800">
                                            Administer Email
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter Administer Email"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="administerPhone"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-800">
                                            Administer Phone
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter Administer Phone"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="administerId"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-800">
                                            Administer ID
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter Administer ID"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>

                    <div>
                        <Checkbox />
                        <span className="ml-2 text-sm text-black">
                            An invite link will be sent to the Facility Admin
                            `&apos`s email address above.
                        </span>
                    </div>

                    <Department
                        form={form}
                        errors={
                            errors?.departments && (
                                <p className="text-sm text-red-500">
                                    {errors.departments.message}
                                </p>
                            )
                        }
                    />

                    <Service
                        form={form}
                        errors={
                            errors?.services && (
                                <p className="text-sm text-red-500">
                                    {errors.services.message}
                                </p>
                            )
                        }
                    />

                    <ServiceOffered
                        form={form}
                        errors={
                            errors?.services && (
                                <p className="text-sm text-red-500">
                                    {errors.services.message}
                                </p>
                            )
                        }
                    />

                    <Contacts
                        form={form}
                        errors={
                            errors?.services && (
                                <p className="text-sm text-red-500">
                                    {errors.services.message}
                                </p>
                            )
                        }
                    />

                    <Banks
                        form={form}
                        errors={
                            errors?.banks && (
                                <p className="text-sm text-red-500">
                                    {errors.banks.message}
                                </p>
                            )
                        }
                    />

                    <div className="flex items-center justify-between space-x-2">
                        <Button
                            type="button"
                            variant={'outline'}
                            className="border-primary text-primary"
                            size={'lg'}
                            onClick={() => onOpenChange(false)}
                        >
                            Back
                        </Button>

                        <Button type="submit" size={'lg'} disabled={isLoading}>
                            Save
                        </Button>
                    </div>
                </form>
            </Form>
        </>
    );
}
