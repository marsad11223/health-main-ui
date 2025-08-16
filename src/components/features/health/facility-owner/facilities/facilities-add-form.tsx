'use client';

import FormSection from '@/components/common/Formbuilder';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Plus, UploadCloud } from 'lucide-react';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import {
    CHPBankForm,
    DepartmentsForm,
    formSchema,
    ServicePointsForm,
} from '@/lib/constants/schema';
import { useMemo, useState } from 'react';

import { Form } from '@/components/ui/form';
import { DepartmentModal } from './departments-modal';
import { Checkbox } from '@/components/ui/checkbox';
import { bank, departments, fields, service } from './Columns';
import { useCreateNewFacilityMutation } from '@/store/api-slices/facility-owner/health/facility-api';
import { toast } from 'sonner';
import { ServicePointsModal } from '@/components/features/dashboard/service-points-modal/service-points-modal';
import AddBankDialog from '@/components/features/facility-owner/health/chp/chp-AddBank-Dialog';

type DepartmentState = {
    data: any[];
    isEdit: boolean;
    open: boolean;
    dialogData: DepartmentsForm;
};

type ServicePointsState = {
    data: any[];
    isEdit: boolean;
    open: boolean;
    dialogData: any;
};

type bankState = {
    data: any[];
    isEdit: boolean;
    open: boolean;
    dialogData: any;
};

export default function FacilitiesAddForm({
    onOpenChange,
}: {
    onOpenChange: (open: boolean) => void;
}) {
    // Define form state (useForm is in the parent)

    const [createNewFacility, { isLoading }] = useCreateNewFacilityMutation();

    const [department, setDepartment] = useState<DepartmentState>({
        data: [],
        isEdit: false,
        open: false,
        dialogData: { departmentName: '', description: '' },
    });

    const [servicePoints, setServicePoints] = useState<ServicePointsState>({
        data: [],
        isEdit: false,
        open: false,
        dialogData: {},
    });

    const [addBank, setAddBanks] = useState<bankState>({
        data: [],
        isEdit: false,
        open: false,
        dialogData: {},
    });

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            departments: [] as DepartmentsForm[],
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
            services: [] as ServicePointsForm[],
            licenseNumber: '',
            licenseType: '',
            licenseFees: '',
            licenseExpiryDate: '',
            dateIssued: '',
            document: '',
            administerName: '',
            administerEmail: '',
            administerPhone: '',
            banks: [] as CHPBankForm[],
        },
    });

    const {
        formState: { errors },
    } = form;

    // Submit Handler
    async function handleSubmit(data: any) {
        const res = await createNewFacility(data);

        if (res?.data?.success) {
            toast.success('Facility created successfully');
            onOpenChange(false);
        } else {
            toast.error('Facility creation failed');
        }
    }

    const AddDepartment = (data: any) => {
        let updatedData: any[] = [];
        setDepartment((prev) => {
            // Check if the department already exists based on ID

            const existingIndex = prev.data.findIndex(
                (dept) => dept.id === data.id,
            );

            if (existingIndex !== -1) {
                // Update existing department
                updatedData = [...prev.data];
                updatedData[existingIndex] = {
                    ...updatedData[existingIndex],
                    ...data,
                };

                return {
                    ...prev,
                    data: updatedData,
                    open: false,
                };
            } else {
                // Add new department with a unique ID
                const newDepartment = {
                    ...data,
                    id: Date.now(), // Generate new ID
                };
                updatedData = [...prev.data, newDepartment];

                return {
                    ...prev,
                    data: updatedData,
                    open: false,
                };
            }
        });

        form.setValue('departments', updatedData);
    };

    const addServicePoint = (data: any) => {
        let updatedData: any[] = [];
        setServicePoints((prev) => {
            // Check if the service point already exists (edit mode)
            const existingIndex = prev.data.findIndex(
                (item) => item.id === data.id,
            );

            // If editing, update the existing item; otherwise, add a new one
            updatedData =
                existingIndex !== -1
                    ? prev.data.map((item, index) =>
                          index === existingIndex ? { ...data } : item,
                      )
                    : [...prev.data, { ...data, id: Date.now() }]; // Assign ID for new entries

            return {
                ...prev,
                data: updatedData,
                open: false,
            };
        });
        form.setValue('services', updatedData);
    };

    const AddBank = (data: any) => {
        let updatedData: any[] = [];
        setAddBanks((prev) => {
            // Check if the bank already exists (edit mode)
            const existingIndex = prev.data.findIndex(
                (item) => item.id === data.id,
            );

            // If editing, update the existing item; otherwise, add a new one
            updatedData =
                existingIndex !== -1
                    ? prev.data.map((item, index) =>
                          index === existingIndex ? { ...data } : item,
                      )
                    : [...prev.data, { ...data, id: Date.now() }]; // Assign ID for new entries

            return {
                ...prev,
                data: updatedData,
                open: false,
            };
        });
        form.setValue('banks', updatedData);
    };

    // Columns for the DataTable
    const departmentColumns = useMemo(
        () => [
            ...departments,
            {
                accessorKey: 'action',
                header() {
                    return <div className="text-right">Action</div>;
                },
                cell({ row }) {
                    return (
                        <div className="flex items-center justify-end">
                            <Button
                                size={'icon'}
                                variant={'ghost'}
                                className="text-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setDepartment((prev) => ({
                                        ...prev,
                                        open: true,
                                        isEdit: true,
                                        dialogData: row.original,
                                    }));
                                }}
                            >
                                Edit
                            </Button>
                        </div>
                    );
                },
            },
        ],
        [],
    );

    const bankColumns = useMemo(
        () => [
            ...bank,
            {
                id: 'action',
                header: 'Action',
                cell: ({ row }: { row: any }) => (
                    <Button
                        size="sm"
                        onClick={(e) => {
                            e.preventDefault();
                            setAddBanks((prev) => ({
                                ...prev,
                                open: true,
                                isEdit: true,
                                dialogData: row.original,
                            }));
                        }}
                    >
                        Edit
                    </Button>
                ),
                enableSorting: false,
                enableHiding: false,
            },
        ],
        [],
    );

    const serviceColumns = useMemo(
        () => [
            ...service,
            {
                id: 'action',
                header: 'Action',
                cell: ({ row }: { row: any }) => (
                    <Button
                        size="sm"
                        onClick={(e) => {
                            e.preventDefault();
                            setServicePoints((prev) => ({
                                ...prev,
                                open: true,
                                isEdit: true,
                                dialogData: row.original,
                            }));
                        }}
                    >
                        Edit
                    </Button>
                ),
                enableSorting: false,
                enableHiding: false,
            },
        ],
        [],
    );

    return (
        <>
            {/* FORM */}
            <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)}>
                    <section className="space-y-4">
                        <div className="mx-auto mt-2 w-full rounded-lg border bg-white p-5 shadow-sm">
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

                                <Button
                                    onClick={() =>
                                        setDepartment((prev) => ({
                                            ...prev,
                                            isEdit: false,
                                            dialogData: {
                                                departmentName: '',
                                                description: '',
                                            },

                                            open: true,
                                        }))
                                    }
                                    size={'sm'}
                                    type="button"
                                >
                                    <Plus strokeWidth={2.5} />
                                    <span>Add</span>
                                </Button>
                            </div>

                            <DataTable
                                data={department.data ?? []}
                                columns={departmentColumns || []}
                                containerClassName="!rounded-xl border border-gray-200 p-0 my-3"
                            />

                            {errors?.departments && (
                                <p className="text-sm text-red-500">
                                    {errors.departments.message}
                                </p>
                            )}
                        </div>

                        <div className="mx-auto max-w-[44.5rem] rounded-lg border bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <h2 className="mb-1 text-xl font-bold">
                                    Add Service Points
                                </h2>
                                <Button
                                    onClick={() =>
                                        setServicePoints((prev) => ({
                                            ...prev,
                                            open: true,
                                            isEdit: false,
                                            dialogData: {},
                                        }))
                                    }
                                    size={'sm'}
                                    type="button"
                                >
                                    <Plus strokeWidth={2.5} />
                                    <span>Add</span>
                                </Button>
                            </div>
                            <DataTable
                                data={servicePoints?.data ?? []}
                                columns={serviceColumns || []}
                                containerClassName="!rounded-xl border border-gray-200 p-0 my-3"
                            />

                            {errors?.services && (
                                <p className="text-sm text-red-500">
                                    {errors.services.message}
                                </p>
                            )}
                        </div>

                        <div className="mx-auto rounded-lg border bg-white p-3 shadow-sm">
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
                                        'w-2/4 cursor-pointer rounded-lg border border-dashed bg-gray-50 p-6 text-center transition hover:bg-gray-100',
                                    )}
                                >
                                    <UploadCloud
                                        className="mx-auto mb-2 text-gray-400"
                                        size={28}
                                    />
                                    <p className="text-sm">
                                        <span className="cursor-pointer font-medium text-blue-500">
                                            Click to upload
                                        </span>{' '}
                                        or drag and drop
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mx-auto rounded-lg border bg-white p-3 shadow-sm">
                            <h2 className="mb-1 text-xl font-bold">
                                Administration Contact Information
                            </h2>

                            <FormSection
                                form={form}
                                fields={fields.contactInformation}
                            />
                        </div>

                        <div className="mx-auto rounded-lg border bg-white p-3 shadow-sm">
                            <div className="flex items-center justify-between">
                                <h2 className="mb-1 text-xl font-bold">
                                    Add Bank
                                </h2>
                                <Button
                                    size={'sm'}
                                    type="button"
                                    onClick={() =>
                                        setAddBanks((prev) => ({
                                            ...prev,
                                            open: true,
                                            isEdit: false,
                                        }))
                                    }
                                >
                                    <Plus strokeWidth={2.5} />
                                    <span>Add</span>
                                </Button>
                            </div>

                            <DataTable
                                data={addBank.data || []}
                                columns={bankColumns || []}
                                containerClassName="!rounded-xl border border-gray-200 p-0 my-3"
                            />

                            {errors?.banks && (
                                <p className="text-sm text-red-500">
                                    {errors.banks.message}
                                </p>
                            )}
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="password-link" />
                            <label
                                htmlFor="password-link"
                                className="text-sm font-medium leading-none text-gray-700 dark:text-gray-300"
                            >
                                A set password link will be sent to the Facility
                                Admin email address.
                            </label>
                        </div>

                        <div className="mx-3 mt-6 flex justify-between">
                            <Button
                                onClick={(e) => {
                                    e.preventDefault();
                                    onOpenChange(false);
                                }}
                                variant={'outline'}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant={'default'}
                                disabled={isLoading}
                            >
                                Save
                            </Button>
                        </div>
                    </section>
                </form>
            </Form>

            {/* Dialogs */}
            <DepartmentModal
                title={
                    !department?.isEdit ? 'Add Department' : 'Edit Department'
                }
                open={department?.open}
                onFormSubmit={AddDepartment}
                data={department?.dialogData || {}}
                onOpenChange={() =>
                    setDepartment((prev) => ({
                        ...prev,
                        open: false,
                        isEdit: false,
                    }))
                }
                isEdit={department?.isEdit}
                handleDelete={() =>
                    setDepartment((prev) => ({
                        ...prev, // TODO
                        open: false,
                        data: prev.data.filter(
                            (item) => item.id !== department.dialogData.id,
                        ),
                    }))
                }
            />

            <ServicePointsModal
                title="Add Service Point"
                open={servicePoints.open}
                data={servicePoints.dialogData}
                onFormSubmit={addServicePoint}
                onOpenChange={() =>
                    setServicePoints((prev) => ({
                        ...prev,
                        open: false,
                        isEdit: false,
                    }))
                }
                isEdit={servicePoints.isEdit}
                handleDelete={() =>
                    setServicePoints((prev) => ({
                        ...prev,
                        open: false,
                        data: prev.data.filter(
                            (item) => item.id !== servicePoints.dialogData.id,
                        ),
                    }))
                }
            />

            <AddBankDialog
                open={addBank.open}
                setOpen={() =>
                    setAddBanks((prev) => ({ ...prev, open: false }))
                }
                dialogData={addBank.dialogData}
                handleBank={AddBank}
                edit={addBank.isEdit}
                handleDelete={() =>
                    setAddBanks((prev) => ({
                        ...prev,
                        open: false,
                        data: prev.data.filter(
                            (item) => item.id !== addBank.dialogData.id,
                        ),
                    }))
                }
            />
        </>
    );
}
