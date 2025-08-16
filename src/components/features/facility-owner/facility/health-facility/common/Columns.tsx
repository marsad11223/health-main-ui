import { ColumnDef } from '@tanstack/react-table';
import { Mail, Phone } from 'lucide-react';

// columns -
export const departments: ColumnDef<any>[] = [
    {
        accessorKey: 'departmentName',
        header: 'Department Name',
    },

    {
        accessorKey: 'description',
        header: 'Description',
    },
];

export const bank = [
    { accessorKey: 'bankName', header: 'Bank Name' },
    { accessorKey: 'branchName', header: 'Branch Name' },
    { accessorKey: 'accountName', header: 'Account Name' },
    { accessorKey: 'accountNumber', header: 'Account Number' },
];
export const service: ColumnDef<any>[] = [
    {
        accessorKey: 'servicePointName',
        header: 'Service Point Name',
    },

    {
        accessorKey: 'department',
        header: 'Department',
    },
    {
        accessorKey: 'numberofStations',
        header: 'Number of stations',
    },
    {
        accessorKey: 'shifts',
        header: 'Shifts',
    },
    {
        accessorKey: 'numberofShifts',
        header: 'Number of Shifts',
    },
];

export const serviceOffered: ColumnDef<any>[] = [
    {
        accessorKey: 'services',
        header: 'Services',
    },

    {
        accessorKey: 'servicePoint',
        header: 'Service Point',
    },
    {
        accessorKey: 'numberofStations',
        header: 'Number of stations',
    },
];
export const contacts: ColumnDef<any>[] = [
    {
        accessorKey: 'contactName',
        header: 'Contact Name',
    },

    {
        accessorKey: 'phoneNumber',
        header: 'Phone Number',
    },
];

// ----------------------------------
// -------- Feilds

export const fields = {
    facility: [
        {
            name: 'name',
            label: 'Name',
            placeholder: 'Enter Facility Name',
            disabled: true,
        },
        {
            name: 'facilityType',
            label: 'Facility Type',
            disabled: true,
            placeholder: 'Health Centre, Hospital, etc.',
        },
        {
            name: 'kephLevel',
            label: 'KEPH Level',
            disabled: true,
            placeholder: 'Level 3A, Level 4, etc.',
        },
        {
            name: 'owner',
            label: 'Owner',
            disabled: true,
            placeholder: 'County, Private, etc.',
        },
        {
            name: 'category',
            label: 'Category',
            disabled: true,
            placeholder: 'Ministry of Health, NGO, etc.',
        },
        {
            name: 'registrationNumber',
            label: 'Registration Number',
            disabled: true,
            placeholder: 'P14/3383/001',
        },
        {
            name: 'administrator',
            label: 'Administrator',
            disabled: true,
            placeholder: 'Dr. James Doe',
        },
        { name: 'address', label: 'Address', placeholder: 'City, Region' },
        {
            name: 'phoneNumber',
            label: 'Phone Number',
            placeholder: '0712345678',
            disabled: true,
            icon: Phone,
        },
        {
            name: 'email',
            label: 'Email',
            disabled: true,
            placeholder: 'example@mail.com',
            icon: Mail,
        },
        {
            name: 'website',
            label: 'Website',
            disabled: true,
            placeholder: 'https://example.com',
        },
    ],
    contactInformation: [
        {
            name: 'administerName',
            label: 'Administrator’s Name',
            disabled: true,
            placeholder: 'Enter Administrator’s Name',
        },
        {
            name: 'administerEmail',
            disabled: true,
            label: 'Administrator’s Email Address',
            placeholder: 'john@email.com',
        },
        {
            name: 'administerPhone',
            label: 'Administrator’s Phone Number',
            disabled: true,
            placeholder: '+25470000000',
        },
    ],

    LicenseDetailsFields: [
        {
            name: 'licenseNumber',
            disabled: true,
            label: 'License Number',
            placeholder: 'License Number',
        },
        {
            name: 'licenseType',
            disabled: true,
            label: 'License Type',
            placeholder: 'License Type',
        },
        {
            name: 'licenseFees',
            disabled: true,
            label: 'License Fees',
            placeholder: 'KES 0',
        },
        {
            name: 'licenseExpiryDate',
            disabled: true,
            label: 'License Expiry Date',
            type: 'date',
            placeholder: 'License Expiry Date',
        },
        {
            name: 'dateIssued',
            disabled: true,
            label: 'Date of Issuance',
            type: 'date',
            placeholder: '1st Sept. 2020',
        },
    ],
};
