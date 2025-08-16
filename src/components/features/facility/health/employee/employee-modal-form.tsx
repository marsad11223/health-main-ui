'use client';

import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    EmployeeDetailsSchema,
    employeeDetailsSchema,
} from '@/lib/constants/schema';
import { PhoneCell, MailIcon } from '@/assets/svgs';
import { useCreateFacilityEmployeeMutation } from '@/store/api-slices/facility/health/employee-api';
import { toast } from 'sonner';
import { EmployeeDetails } from '@/types/types';
import {
    useGetFacilityEmployeeDetailsQuery,
    useUpdateFacilityEmployeeMutation,
} from '@/store/api-slices/facility/health/employee-api';
import { useParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import { DataTable } from '@/components/common/data-table';
import { Plus } from 'lucide-react';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { StatusBadge } from '@/components/common/status-badge';
import { ServicePointsModal } from '@/components/features/dashboard/service-points-modal/service-points-modal';
import ConfirmDiaLog from '@/components/common/confirm-dialog';

export default function EmployeeModalForm({
    onOpenChange,
}: {
    onOpenChange: (open: boolean) => void;
}) {
    const params = useParams();
    const idNumber = params.idNumber;
    const [createEmployee, { isLoading }] = useCreateFacilityEmployeeMutation();
    const [updateEmployee, { isLoading: isUpdatingEmployee }] =
        useUpdateFacilityEmployeeMutation();
    const {
        data: employeeDetails,
        isLoading: isLoadingDetails,
        isFetching,
    } = useGetFacilityEmployeeDetailsQuery({
        idNumber: String(idNumber) || '10000000',
    });
    const [isDeleteServicesOpen, setIsDeleteServicesOpen] =
        React.useState(false);
    const [handleDialog, setHandleDialog] = React.useState({
        data: [],
        isEdit: false,
        dialogData: {},
        open: false,
    });

    const form = useForm<EmployeeDetailsSchema>({
        resolver: zodResolver(employeeDetailsSchema),
        defaultValues: {
            name: '',
            phoneNumber: '',
            emailAddress: '',
            assignedFacility: '',
            idNumber: '',
            countryofResidence: '',
            nationality: '',
            county: '',
            categoryOfPractice: '',
            instituteOfGraduation: '',
            degree: '',
            placeOfPractice: '',
            license: '',
            licenseFeesPaid: '',
            licenseType: '',
            expiryDate: '',
            dateOfIssuance: '',
            comment: '',
            servicePoints: [],
        },
    });
    const {
        handleSubmit,
        setValue,
        formState: { errors },
        watch,
    } = form;

    const onFormSubmit = (data: any) => {
        let updatedData: any[] = [];

        setHandleDialog((prev: any) => {
            // Check if the department already exists based on ID

            const existingIndex = prev?.data?.findIndex(
                (item: any) => item.id === data.id,
            );

            if (existingIndex !== -1) {
                // Update existing Bank
                updatedData = [...prev?.data];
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
                // Add new Bank with a unique ID
                const newData = {
                    ...data,
                    id: String(Date.now()), // Generate new ID
                };
                updatedData = [...prev?.data, newData];

                return {
                    ...prev,
                    data: updatedData,
                    open: false,
                };
            }
        });

        form.setValue('servicePoints', updatedData);
    };

    const handleDeleteService = (data: any) => {
        setHandleDialog((prev: any) => {
            const updatedData = prev?.data?.filter(
                (item: any) => item.id !== data.id,
            );

            return {
                ...prev,
                data: updatedData,
                open: false,
            };
        });
        setIsDeleteServicesOpen(false);
    };

    useEffect(() => {
        if (idNumber && idNumber !== 'new' && employeeDetails?.data) {
            const data = employeeDetails.data;
            Object.keys(data).forEach((key: any) => {
                if (data[key] !== undefined) {
                    setValue(key, data[key]);
                }
            });
        }
    }, [idNumber, employeeDetails, setValue]);

    const submit: SubmitHandler<EmployeeDetailsSchema> = async (
        data: EmployeeDetails,
    ) => {
        try {
            if (idNumber && idNumber !== 'new') {
                const updateResponse = await updateEmployee({
                    Employee: { ...data },
                });
                if (!('error' in updateResponse)) {
                    toast.success('Employee details updated successfully');
                }
            } else {
                const result: any = await createEmployee({
                    Employee: { ...data },
                });
                if (result.data.success) {
                    toast.success('Employee added successfully!');
                }
            }
        } catch (error) {
            console.log('error:', error);
        } finally {
            onOpenChange(false);
        }
    };

    // columns
    const columns = [
        { accessorKey: 'servicePointName', header: 'Service Point Name' },
        { accessorKey: 'department', header: 'Department' },
        { accessorKey: 'numberofStations', header: 'Number of stations' },
        { accessorKey: 'shifts', header: 'Shifts' },
        {
            id: 'action',
            header: 'Action',
            cell: ({ row }: { row: any }) => (
                <button
                    className="font-semibold text-[#4264D0] hover:text-[#4264D0] focus:outline-none"
                    onClick={() =>
                        setHandleDialog({
                            ...handleDialog,
                            open: true,
                            dialogData: row.original,
                            isEdit: true,
                        })
                    }
                >
                    Edit
                </button>
            ),
            enableSorting: false,
            enableHiding: false,
        },
    ];
    const servicePoints = watch();

    return (
        <>
            <Form {...form}>
                <form className="w-full" onSubmit={handleSubmit(submit)}>
                    <div className="space-y-6">
                        <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                            <Loader
                                variant={'bounce'}
                                visible={
                                    isLoadingDetails ||
                                    isFetching ||
                                    isUpdatingEmployee
                                }
                            />
                            <div className="mb-8 flex flex-col">
                                <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                    Personal Details
                                </span>
                                <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                    See all the licensee&lsquo;s personal
                                    details below
                                </span>
                            </div>
                            <div className="space-y-3">
                                <div className="flex w-full flex-col md:flex-row">
                                    <div className="w-full md:pr-4">
                                        <FormField
                                            name="name"
                                            control={form.control}
                                            render={({
                                                field,
                                                fieldState: { error },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-default">
                                                        Full Name
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter your full name"
                                                            {...field}
                                                            error={error}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>

                                    <div className="w-full md:pr-4">
                                        <FormField
                                            name="assignedFacility"
                                            control={form.control}
                                            render={({
                                                field,
                                                fieldState: { error },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-default">
                                                        Assigned Facility
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter Assigned Facility"
                                                            {...field}
                                                            error={error}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                </div>
                                <div className="flex w-full flex-col md:flex-row">
                                    <div className="w-full md:pr-4">
                                        <FormField
                                            name="emailAddress"
                                            control={form.control}
                                            render={({
                                                field,
                                                fieldState: { error },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-default">
                                                        Email address
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter your email address"
                                                            type="email"
                                                            startIcon={MailIcon}
                                                            {...field}
                                                            error={error}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <div className="w-full md:pr-4">
                                        <FormField
                                            name="phoneNumber"
                                            control={form.control}
                                            render={({
                                                field,
                                                fieldState: { error },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-default">
                                                        Phone Number
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter your phone number"
                                                            type="text"
                                                            startIcon={
                                                                PhoneCell
                                                            }
                                                            {...field}
                                                            error={error}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                            <div className="mb-8 flex flex-col">
                                <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                    Identification Details
                                </span>
                                <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                    See all the licensee&lsquo;s identification
                                    details below
                                </span>
                            </div>
                            <div className="space-y-3 rounded-xl">
                                <div className="flex w-full flex-col md:flex-row">
                                    <div className="w-full md:pr-4">
                                        <FormField
                                            name="idNumber"
                                            control={form.control}
                                            render={({
                                                field,
                                                fieldState: { error },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-default">
                                                        ID No
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter your ID number"
                                                            {...field}
                                                            error={error}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <div className="w-full md:pr-4">
                                        <FormField
                                            name="countryofResidence"
                                            control={form.control}
                                            render={({
                                                field,
                                                fieldState: { error },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-default">
                                                        Country of Residence
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter Country of Residence"
                                                            {...field}
                                                            error={error}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                </div>
                                <div className="flex w-full flex-col md:flex-row">
                                    <div className="w-full md:pr-4">
                                        <FormField
                                            name="nationality"
                                            control={form.control}
                                            render={({
                                                field,
                                                fieldState: { error },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-default">
                                                        Nationality
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter your Nationality"
                                                            {...field}
                                                            error={error}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <div className="w-full md:pr-4">
                                        <FormField
                                            name="county"
                                            control={form.control}
                                            render={({
                                                field,
                                                fieldState: { error },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-default">
                                                        County
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter your County"
                                                            {...field}
                                                            error={error}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                            <div className="mb-8 flex flex-col">
                                <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                    Professional Details
                                </span>
                                <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                    See all the licensee&lsquo;s professional
                                    identification details below
                                </span>
                            </div>
                            <div className="space-y-3 rounded-xl">
                                <div className="flex w-full flex-col md:flex-row">
                                    <div className="w-full md:pr-4">
                                        <FormField
                                            name="categoryOfPractice"
                                            control={form.control}
                                            render={({
                                                field,
                                                fieldState: { error },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-default">
                                                        Category of Practice
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter your Category of Practice"
                                                            {...field}
                                                            error={error}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <div className="w-full md:pr-4">
                                        <FormField
                                            name="instituteOfGraduation"
                                            control={form.control}
                                            render={({
                                                field,
                                                fieldState: { error },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-default">
                                                        Institute of Graduation
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter Institute of Graduation"
                                                            {...field}
                                                            error={error}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                </div>
                                <div className="flex w-full flex-col md:flex-row">
                                    <div className="w-full md:pr-4">
                                        <FormField
                                            name="degree"
                                            control={form.control}
                                            render={({
                                                field,
                                                fieldState: { error },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-default">
                                                        Degree
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter your Degree"
                                                            {...field}
                                                            error={error}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <div className="w-full md:pr-4">
                                        <FormField
                                            name="placeOfPractice"
                                            control={form.control}
                                            render={({
                                                field,
                                                fieldState: { error },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-default">
                                                        Place of Practice
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter your Place of Practice"
                                                            error={error}
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                            <div className="mb-8 flex flex-col">
                                <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                    License Details
                                </span>
                                <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                    See all the License details below
                                </span>
                            </div>
                            <div className="space-y-3 rounded-xl">
                                <div className="flex w-full flex-col md:flex-row">
                                    <div className="w-full md:pr-4">
                                        <FormField
                                            name="license"
                                            control={form.control}
                                            render={({
                                                field,
                                                fieldState: { error },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-default">
                                                        License
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter your License"
                                                            error={error}
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <div className="w-full md:pr-4">
                                        <FormField
                                            name="licenseFeesPaid"
                                            control={form.control}
                                            render={({
                                                field,
                                                fieldState: { error },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-default">
                                                        License fees paid
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter License fees paid"
                                                            error={error}
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                </div>
                                <div className="flex w-full flex-col md:flex-row">
                                    <div className="w-full md:w-1/2 md:pr-4">
                                        <FormField
                                            name="licenseType"
                                            control={form.control}
                                            render={({
                                                field,
                                                fieldState: { error },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-default">
                                                        License Type
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter your License Type"
                                                            {...field}
                                                            error={error}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <div className="mt-3 flex w-full flex-row items-center justify-between gap-3 md:mt-0 md:w-1/2 md:justify-normal md:pr-4">
                                        <div className="w-1/2 sm:w-8/12 md:w-1/2">
                                            <FormField
                                                name="expiryDate"
                                                control={form.control}
                                                render={({
                                                    field,
                                                    fieldState: { error },
                                                }) => (
                                                    <FormItem>
                                                        <FormLabel className="text-default">
                                                            Expiry Date
                                                        </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                placeholder="Enter your Expiry Date"
                                                                type="date"
                                                                {...field}
                                                                error={error}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                        <StatusBadge
                                            variant={'destructive'}
                                            className="mt-1.5"
                                        >
                                            5 Days Left
                                        </StatusBadge>
                                    </div>
                                </div>
                                <div className="flex w-full flex-col md:flex-row">
                                    <div className="w-full md:w-1/2 md:pr-4">
                                        <FormField
                                            name="dateOfIssuance"
                                            control={form.control}
                                            render={({
                                                field,
                                                fieldState: { error },
                                            }) => (
                                                <FormItem>
                                                    <FormLabel className="text-default">
                                                        Date of Issuance
                                                    </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder="Enter your Date of Issuance"
                                                            type="date"
                                                            {...field}
                                                            error={error}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                </div>
                                <div className="flex w-full flex-col md:flex-row">
                                    <div className="w-full md:w-1/2 md:pr-4">
                                        <span className="text-left text-[14px] font-normal leading-[20px] text-[#344054]">
                                            Accompanying Documentation
                                        </span>
                                        <br />
                                        <div className="mt-1 max-w-[340px] rounded-lg border border-[#EAECF0] bg-white p-8">
                                            Felix Omondi License.pdf
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <section className="space-y-2 rounded-lg border border-gray-200 bg-white p-5">
                            <div className="flex items-center justify-between">
                                <h4 className="text-lg font-semibold">
                                    {' '}
                                    Add Service Points
                                </h4>

                                <Button
                                    onClick={() =>
                                        setHandleDialog({
                                            ...handleDialog,
                                            open: true,
                                            isEdit: false,
                                            dialogData: {},
                                        })
                                    }
                                    size={'sm'}
                                    type="button"
                                >
                                    <Plus strokeWidth={2.5} />
                                    <span>Add</span>
                                </Button>
                            </div>

                            <DataTable
                                border={false}
                                containerClassName="!rounded-xl border border-gray-200 p-0 my-3"
                                columns={columns || []}
                                data={handleDialog?.data || []}
                                loading={false}
                            />
                            {errors['servicePoints'] &&
                                !servicePoints['servicePoints']?.length && (
                                    <div className="text-sm text-red-500">
                                        {errors['servicePoints']?.message}
                                    </div>
                                )}
                        </section>

                        <div className="w-full py-3">
                            <div className="flex flex-row justify-between space-x-2">
                                <Button
                                    size={'lg'}
                                    variant={'outline'}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onOpenChange(false);
                                    }}
                                >
                                    Cancel
                                </Button>

                                <Button
                                    size={'lg'}
                                    type="submit"
                                    variant={'submit'}
                                >
                                    {isLoading ? <Loader visible /> : 'Submit'}
                                </Button>
                            </div>
                        </div>
                    </div>
                </form>
            </Form>

            <ServicePointsModal
                title={
                    !handleDialog.isEdit
                        ? 'Add Service Point'
                        : 'Edit Service Point'
                }
                open={handleDialog.open}
                onFormSubmit={onFormSubmit}
                data={handleDialog?.dialogData || {}}
                onOpenChange={(value: boolean) =>
                    setHandleDialog((prev: any) => ({
                        ...prev,
                        open: value,
                    }))
                }
                isEdit={handleDialog.isEdit}
                handleDelete={() => setIsDeleteServicesOpen(true)}
            />

            <ConfirmDiaLog
                title="Delete"
                description="Are you sure you want to delete this service point?"
                open={isDeleteServicesOpen}
                onOpenChange={setIsDeleteServicesOpen}
                confirmButtonProps={{
                    children: (
                        <>
                            <p>Delete</p>
                        </>
                    ),
                    onClick: () =>
                        handleDialog.data &&
                        handleDeleteService(handleDialog.dialogData),
                    variant: 'destructive',
                }}
            />
        </>
    );
}
