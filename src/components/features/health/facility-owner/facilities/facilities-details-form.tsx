'use client';

import FormSection from '@/components/common/Formbuilder';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { ExternalLink, File } from 'lucide-react';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import { useEffect } from 'react';
import { Form } from '@/components/ui/form';
import { bank, departments, fields, service } from './Columns';
import { useRouter } from 'next/navigation';
import { formSchema } from '@/lib/constants/schema';

export default function FacilitiesDetailsForm({
    data: FacilityDetails,
}: {
    data: any; // TODO: ADD PROPER TYPE
}) {
    // Define form state (useForm is in the parent)
    const router = useRouter();

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            departments: [],
            name: '',
            facilityType: '',
            kephLevel: '',
            owner: '',
            category: '',
            registrationNumber: '',
            administrator: '',
            address: '',
            phoneNumber: '',
            email: '',
            website: '',
            services: [],
            banks: [],
            licenseNumber: '',
            licenseType: '',
            licenseFees: '',
            licenseExpiryDate: '',
            dateIssued: '',
            document: '',
            administerName: '',
            administerEmail: '',
            administerPhone: '',
        },
    });

    useEffect(() => {
        form.reset({
            ...FacilityDetails,
            departments: FacilityDetails.departments || [],
            services: FacilityDetails.services || [],
            banks: FacilityDetails.banks || [],
        });
    }, [FacilityDetails, form]);

    return (
        <>
            <Form {...form}>
                <form>
                    <section className="space-y-4">
                        <div className="mx-auto w-full rounded-lg border bg-white p-5 shadow-sm">
                            <h2 className="mb-1 text-xl font-bold">
                                Facility Details
                            </h2>
                            <p className="mb-4 text-sm text-gray-500">
                                See all the facility’s details below
                            </p>

                            <FormSection form={form} fields={fields.facility} />
                        </div>

                        <div className="mx-auto rounded-lg border bg-white p-3 shadow-sm">
                            <div className="flex items-center justify-between">
                                <h2 className="mb-1 text-xl font-bold">
                                    Add Department
                                </h2>
                            </div>

                            <DataTable
                                data={form.watch('departments') ?? []}
                                columns={departments || []}
                                containerClassName="!rounded-xl border border-gray-200 p-0 my-3"
                            />
                        </div>

                        <div className="mx-auto rounded-lg border bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <h2 className="mb-1 text-xl font-bold">
                                    Add Service Points
                                </h2>
                            </div>
                            <DataTable
                                data={form.watch('services') ?? []}
                                columns={service || []}
                                containerClassName="!rounded-xl border border-gray-200 p-0 my-3"
                            />
                        </div>

                        <div className="mx-auto rounded-lg border bg-white p-5 shadow-sm">
                            <h2 className="mb-1 text-xl font-bold">
                                License Details
                            </h2>
                            <p className="mb-4 text-sm text-gray-500">
                                See all the License details below
                            </p>

                            <FormSection
                                form={form}
                                fields={fields.LicenseDetailsFields}
                            />

                            <div className="my-3">
                                <Label
                                    htmlFor="licenseDocument"
                                    className="mb-2"
                                >
                                    Accompanying Documentation{' '}
                                </Label>
                                <div
                                    className={cn(
                                        'flex w-2/4 cursor-pointer justify-center rounded-lg border bg-gray-50 p-4 text-center transition hover:bg-gray-100',
                                    )}
                                >
                                    <File
                                        className="mx-auto mb-2 text-gray-400"
                                        size={28}
                                    />
                                    <p>mhc.pdf</p>
                                </div>

                                <div className="mt-2 flex w-1/4 items-center justify-center gap-2 rounded-lg border border-[#4264D0] bg-gray-50 p-2 font-semibold text-[#4264D0]">
                                    <p>Renew License</p>
                                    <ExternalLink
                                        className="text-[#4264D0]"
                                        size={15}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="mx-auto rounded-lg border bg-white p-5 shadow-sm">
                            <h2 className="mb-1 text-xl font-bold">
                                Administration Contact Information
                            </h2>

                            <FormSection
                                form={form}
                                fields={fields.contactInformation}
                            />
                        </div>

                        <div className="mx-auto rounded-lg border bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <h2 className="mb-1 text-xl font-bold">
                                    Add Bank
                                </h2>
                            </div>

                            <DataTable
                                data={form.watch('banks') || []}
                                columns={bank || []}
                                containerClassName="!rounded-xl border border-gray-200 p-0 my-3"
                            />
                        </div>

                        <div className="mx-auto rounded-lg border bg-white p-5 shadow-sm">
                            <div className="mx-3 flex justify-end">
                                <Button
                                    size={'lg'}
                                    type="submit"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        router.back();
                                    }}
                                >
                                    Back
                                </Button>
                            </div>
                        </div>
                    </section>
                </form>
            </Form>
        </>
    );
}
