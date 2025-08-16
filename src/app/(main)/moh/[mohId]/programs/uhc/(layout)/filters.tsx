import { DataFilterOption } from '@/components/common/data-filter-modal';

type RequisitionsFilterKeys = 'status' | 'requisitionDate' | 'quantity';

export const mohUHSfilterOptions: Record<
    'requisitions',
    DataFilterOption<Record<RequisitionsFilterKeys, any>>[]
> = {
    requisitions: [
        {
            label: 'Status',
            key: 'status',
            options: [
                {
                    label: 'Pending',
                    value: 'Pending',
                },
                {
                    label: 'Approved',
                    value: 'Approved',
                },
                {
                    label: 'Declined',
                    value: 'Declined',
                },
            ],
        },
        {
            label: 'Requisition Date',
            key: 'requisitionDate',
            options: [
                {
                    label: '2025-01-01',
                    value: '2025-01-01',
                },
            ],
        },
        {
            label: 'Quantity',
            key: 'quantity',
            options: [
                {
                    label: 'Less than 10',
                    value: 'less_than_10',
                },
            ],
        },
    ] as DataFilterOption<any>[],
};
