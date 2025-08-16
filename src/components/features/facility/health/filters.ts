import { DataFilterOption } from '@/components/common/data-filter-modal';

type RequisitionsFilterKeys = 'status' | 'workflowStatus' | 'facility';

export const filterOptions: Record<
    | 'health'
    | 'chps'
    | 'assets'
    | 'requisitions'
    | 'departments'
    | 'rma'
    | 'birth-notifications'
    | 'service-points',
    DataFilterOption<Record<RequisitionsFilterKeys, any>>[]
> = {
    health: [
        {
            label: 'License Type',
            key: 'licenseType',
            options: [
                { label: 'Medical Officer', value: 'Medical Officer' },
                { label: 'Specialist', value: 'Specialist' },
                { label: 'Pharmacy', value: 'Pharmacy' },
                { label: 'Psychiatrist', value: 'Psychiatrist' },
                { label: 'General Practice', value: 'General Practice' },
            ],
        },
        {
            label: 'Status',
            key: 'status',
            options: [
                { label: 'Approved', value: 'Approved' },
                { label: 'Expired', value: 'Expired' },
                { label: 'Denied', value: 'Denied' },
                { label: 'In Review', value: 'In Review' },
                { label: 'Renewal Review', value: 'Renewal Review' },
                { label: 'Info Requested', value: 'Info Requested' },
            ],
        },
    ] as DataFilterOption<Record<string, any>>[],
    chps: [
        {
            label: 'Cluster',
            key: 'cluster',
            options: [
                {
                    label: 'Cluster A',
                    value: 'Cluster A',
                },
                {
                    label: 'Cluster B',
                    value: 'Cluster B',
                },
                {
                    label: 'Cluster C',
                    value: 'Cluster C',
                },
            ],
        },
        {
            label: 'Role',
            key: 'role',
            options: [
                {
                    label: 'Manager',
                    value: 'Manager',
                },
                {
                    label: 'Coordinator',
                    value: 'Coordinator',
                },
                {
                    label: 'Admin',
                    value: 'Admin',
                },
            ],
        },
    ] as DataFilterOption<Record<string, any>>[],
    assets: [
        {
            label: 'Model',
            key: 'model',
            options: [
                {
                    label: 'Philips',
                    value: 'Philips DigitalDiagnost',
                },
                {
                    label: 'Samsung',
                    value: 'Samsung',
                },
            ],
        },
    ] as DataFilterOption<Record<string, any>>[],
    departments: [
        {
            label: 'Department',
            key: 'departmentName',
            options: [
                {
                    label: 'Oncology',
                    value: 'Oncology',
                },
                {
                    label: 'Radiology',
                    value: 'Radiology',
                },
            ],
        },
    ] as DataFilterOption<Record<string, any>>[],
    requisitions: [
        {
            label: 'Facility',
            key: 'facility',
            options: [
                {
                    label: 'Makueni Health Centre',
                    value: 'Makueni Health Centre',
                },
            ],
        },
        {
            label: 'Action Status',
            key: 'status',
            options: [
                {
                    label: 'Approved',
                    value: 'Approved',
                },
                {
                    label: 'Pending',
                    value: 'Pending',
                },
            ],
        },
        {
            label: 'Workflow State',
            key: 'workflowStatus',
            options: [
                {
                    label: 'Approved By Sub-County',
                    value: 'Approved By Sub-County',
                },
                {
                    label: 'Pending Sub-County Approval',
                    value: 'Pending Sub-County Approval',
                },
                {
                    label: 'Pending DHA Approval',
                    value: 'Pending DHA Approval',
                },
                {
                    label: 'Pending Dispatch',
                    value: 'Pending Dispatch',
                },
                {
                    label: 'Declined By Sub-County',
                    value: 'Declined By Sub-County',
                },
            ],
        },
    ] as DataFilterOption<Record<RequisitionsFilterKeys, any>>[],
    rma: [
        {
            label: 'Supplier',
            key: 'supplier',
            options: [
                {
                    label: 'MedTech Inc.',
                    value: 'MedTech Inc.',
                },
                {
                    label: 'HealthCorp',
                    value: 'HealthCorp',
                },
            ],
        },
    ] as DataFilterOption<Record<string, any>>[],
    'birth-notifications': [
        {
            label: 'Status',
            key: 'status',
            options: [],
        },
    ] as DataFilterOption<Record<string, any>>[],
    'service-points': [
        {
            label: 'Department',
            key: 'department',
            options: [
                {
                    label: 'Oncology',
                    value: 'Oncology',
                },
                {
                    label: 'Radiology',
                    value: 'Radiology',
                },
                {
                    label: 'Cardiology',
                    value: 'Cardiology',
                },
                {
                    label: 'Neurology',
                    value: 'Neurology',
                },
            ],
        },
    ] as DataFilterOption<Record<string, any>>[],
};
