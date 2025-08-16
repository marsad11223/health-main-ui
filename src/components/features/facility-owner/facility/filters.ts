import { Facility } from '@/types/types';

import { DataFilterOption } from '@/components/common/data-filter-modal';
export const HealthFacilityfilterOptions: Record<
    string,
    DataFilterOption<any>[]
> = {
    health_facility: [
        {
            label: 'KEPH Level',
            key: 'kephLevel',
            options: [
                {
                    label: 'Level 2',
                    value: 'Level 2',
                },
                {
                    label: 'Level 3',
                    value: 'Level 3',
                },
                {
                    label: 'Level 4',
                    value: 'Level 4',
                },
                {
                    label: 'Level 5',
                    value: 'Level 5',
                },
            ],
        },
        {
            label: 'Facility Type',
            key: 'facilityType',
            options: [
                {
                    label: 'Depensary',
                    value: 'Depensary',
                },
                {
                    label: 'Health Centre',
                    value: 'Health Centre',
                },
                {
                    label: 'Hospital',
                    value: 'Hospital',
                },
                {
                    label: 'Medical Center',
                    value: 'Medical Center',
                },
            ],
        },
    ] as DataFilterOption<Facility>[],
};
