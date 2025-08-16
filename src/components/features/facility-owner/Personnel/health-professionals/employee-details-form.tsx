'use client';

import React, { useEffect } from 'react';
import Input from '@/components/ui/form-input-component';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    EmployeeDetailsSchema,
    employeeDetailsSchema,
} from '@/lib/constants/schema';
import { PhoneCell, MailIcon, PdfIcon } from '@/assets/svgs';
import { DataTable } from '@/components/common/data-table';
import { ColumnDef } from '@tanstack/react-table';
import { StatusBadge } from '@/components/common/status-badge';
import AddFacility from './add-facility';
import AddRole from './add-role';

export default function FacilityOwnerEmployeeDetailsForm({
    formData: employeeDetails,
}: any) {
    const form = useForm<EmployeeDetailsSchema>({
        resolver: zodResolver(employeeDetailsSchema),
        defaultValues: {
            name: employeeDetails?.name || '',
            phoneNumber: employeeDetails?.phoneNumber || '',
            emailAddress: employeeDetails?.emailAddress || '',
            assignedFacility: employeeDetails?.assignedFacility || '',
            idNumber: employeeDetails?.idNumber || '',
            countryofResidence: '',
            nationality: employeeDetails?.nationality || '',
            county: employeeDetails?.county || '',
            categoryOfPractice: employeeDetails?.categoryOfPractice || '',
            instituteOfGraduation: employeeDetails?.instituteOfGraduation || '',
            degree: employeeDetails?.degree || '',
            placeOfPractice: employeeDetails?.placeOfPractice || '',
            license: employeeDetails?.license || '',
            licenseFeesPaid: employeeDetails?.licenseFeesPaid || '',
            licenseType: employeeDetails?.licenseType || '',
            expiryDate: employeeDetails?.expiryDate || '',
            dateOfIssuance: employeeDetails?.dateOfIssuance || '',
            comment: employeeDetails?.comment || '',
        },
    });

    const { register } = form;

    // Set form values
    useEffect(() => {
        if (employeeDetails) {
            form.reset(employeeDetails);
        }
    }, [employeeDetails, form]);

    const assetColumns: ColumnDef<any>[] = [
        {
            accessorKey: 'equipmentName',
            header: 'Equipment Name',
        },
        {
            accessorKey: 'serialNumber',
            header: 'Serial Number',
        },
        {
            accessorKey: 'model',
            header: 'Model',
        },
        {
            accessorKey: 'utilizationRate',
            header: 'Utilization Rate',
        },
        {
            accessorKey: 'action',
            header: 'Action',
            cell: ({ row }) => (
                <a href="#" className="text-blue-500">
                    {row.original.action}
                </a>
            ),
        },
    ];

    return (
        <>
            <form className="w-full">
                <div className="space-y-6">
                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Personal Details
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                See all the licensee&lsquo;s personal details
                                below
                            </span>
                        </div>
                        <div className="space-y-3">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <Input
                                    id="name"
                                    label="Name"
                                    placeholder="Enter your full name"
                                    type={'text'}
                                    disabled
                                    {...register('name')}
                                />

                                <Input
                                    id="assignedFacility"
                                    label="Assigned Facility"
                                    placeholder="Enter Assigned Facility"
                                    type={'text'}
                                    disabled
                                    {...register('assignedFacility')}
                                />

                                <Input
                                    id="emailAddress"
                                    label="Email address"
                                    placeholder="Enter your email address"
                                    type={'email'}
                                    showIcon={true}
                                    icon={<MailIcon />}
                                    disabled
                                    iconPosition="start"
                                    {...register('emailAddress')}
                                />

                                <Input
                                    id="phoneNumber"
                                    label="Phone Number"
                                    placeholder="Enter your phone number"
                                    type={'text'}
                                    showIcon={true}
                                    icon={<PhoneCell />}
                                    disabled
                                    iconPosition="start"
                                    {...register('phoneNumber')}
                                />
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
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <Input
                                    id="idNumber"
                                    label="ID No"
                                    placeholder="Enter your ID number"
                                    type={'text'}
                                    disabled
                                    {...register('idNumber')}
                                />

                                <Input
                                    id="countryofResidence"
                                    label="Country of Residence"
                                    placeholder="Enter Country of Residence"
                                    type={'text'}
                                    disabled
                                    {...register('countryofResidence')}
                                />

                                <Input
                                    id="nationality"
                                    label="Nationality"
                                    placeholder="Enter your Nationality"
                                    type={'text'}
                                    disabled
                                    {...register('nationality')}
                                />

                                <Input
                                    id="county"
                                    label="County"
                                    placeholder="Enter your County"
                                    type={'text'}
                                    disabled
                                    iconPosition="start"
                                    {...register('county')}
                                />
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
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <Input
                                    id="categoryOfPractice"
                                    label="Category of Practice (Cadre Type)"
                                    placeholder="Enter your Category of Practice"
                                    type={'text'}
                                    disabled
                                    {...register('categoryOfPractice')}
                                />

                                <Input
                                    id="instituteOfGraduation"
                                    label="Institute of graduation"
                                    placeholder="Enter Institute of graduation"
                                    type={'text'}
                                    disabled
                                    {...register('instituteOfGraduation')}
                                />

                                <Input
                                    id="degree"
                                    label="Degree"
                                    placeholder="Enter your Degree"
                                    type={'text'}
                                    disabled
                                    {...register('degree')}
                                />

                                <Input
                                    id="placeOfPractice"
                                    label="Place of Practice"
                                    placeholder="Enter your Place of Practice"
                                    type={'text'}
                                    disabled
                                    iconPosition="start"
                                    {...register('placeOfPractice')}
                                />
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
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <Input
                                    id="license"
                                    label="License"
                                    placeholder="Enter your License"
                                    type={'text'}
                                    disabled
                                    {...register('license')}
                                />

                                <Input
                                    id="licenseFeesPaid"
                                    label="License fees paid"
                                    placeholder="Enter License fees paid"
                                    type={'text'}
                                    disabled
                                    {...register('licenseFeesPaid')}
                                />

                                <Input
                                    id="licenseType"
                                    label="License Type:"
                                    placeholder="Enter your License Type"
                                    type={'text'}
                                    disabled
                                    {...register('licenseType')}
                                />

                                <div className="flex w-full flex-col md:flex-row">
                                    <Input
                                        id="expiryDate"
                                        label="Expiry date"
                                        placeholder="Enter your Expiry date"
                                        type={'date'}
                                        disabled
                                        {...register('expiryDate')}
                                    />

                                    <div className="mt-auto flex w-1/2 flex-row pr-4 sm:w-4/12 md:w-1/2">
                                        <div className="h-full w-full md:w-1/2">
                                            <div className="flex w-full flex-col items-center justify-end space-y-2 text-left">
                                                <span className="ml-0 inline pl-0 text-left text-[16px] font-normal leading-[20px] text-[#344054]">
                                                    Days Left
                                                </span>
                                                <StatusBadge>
                                                    5 Days
                                                </StatusBadge>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <Input
                                    id="dateOfIssuance"
                                    label="Date of Issuance"
                                    placeholder="Enter your Date of Issuance"
                                    type={'date'}
                                    disabled
                                    {...register('dateOfIssuance')}
                                />
                            </div>
                            <div className="flex w-full flex-col md:flex-row">
                                <div className="w-full md:w-1/2 md:pr-4">
                                    <span className="text-left text-[14px] font-normal leading-[20px] text-[#344054]">
                                        Accompanying Documentation
                                    </span>
                                    <br />
                                    <div className="mt-1 flex max-w-[340px] items-center gap-2 rounded-lg border border-[#EAECF0] bg-white p-4">
                                        <PdfIcon />
                                        Felix Omondi License.pdf
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <section className="space-y-2 rounded-lg border border-gray-200 bg-white p-5">
                        <div className="flex items-center justify-between">
                            <h4 className="text-lg font-semibold">
                                Assigned Assets
                            </h4>
                        </div>

                        <DataTable
                            border={false}
                            containerClassName="!rounded-xl border border-gray-200 p-0 my-3"
                            columns={assetColumns || []}
                            data={employeeDetails?.assetData || []}
                            loading={false}
                        />
                    </section>

                    <AddFacility
                        data={employeeDetails?.facilityData}
                        detailsForm={true}
                    />

                    <AddRole
                        data={employeeDetails?.roleData}
                        detailsForm={true}
                    />
                </div>
            </form>
        </>
    );
}
