import { DataFilterOption } from '@/components/common/data-filter-modal';
export const LicenseFilterOptions: Record<string, DataFilterOption<any>[]> = {
    license: [
        {
            label: 'License Type',
            key: 'licenseType',
            options: [
                {
                    label: 'General Practice',
                    value: 'General Practice',
                },
                {
                    label: 'Specialist',
                    value: 'Specialist',
                },
            ],
        },
        {
            label: 'Status',
            key: 'status',
            options: [
                {
                    label: 'Active',
                    value: 'Active',
                },
            ],
        },
    ] as DataFilterOption<any>[],
    health: [
        {
            label: 'Facility Name',
            key: 'facilityName',
            options: [
                {
                    label: 'Nairobi',
                    value: 'Nairobi',
                },
            ],
        },
    ] as DataFilterOption<any>[],
    education: [
        {
            label: 'Facility Name',
            key: 'facilityName',
            options: [
                {
                    label: 'Nairobi',
                    value: 'Nairobi',
                },
            ],
        },
    ] as DataFilterOption<any>[],
};
