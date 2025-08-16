import { DataFilterOption } from '@/components/common/data-filter-modal';

type RequisitionsFilterKeys = 'itemName' | 'workflowStatus' | 'workflowStatus';

export const FacilityfilterOptions: Record<
    'assets' | 'requisitions',
    DataFilterOption<Record<RequisitionsFilterKeys, any>>[]
> = {
    assets: [
        {
            label: 'Category',
            key: 'category',
            options: [
                {
                    label: 'Radiology',
                    value: 'Radiology',
                },
                {
                    label: 'Imaging',
                    value: 'Imaging',
                },
            ],
        },
    ] as DataFilterOption<Record<string, any>>[],
    requisitions: [
        {
            label: 'Item Name',
            key: 'itemName',
            options: [
                {
                    label: 'Neon Tab 11',
                    value: 'Neon Tab 11',
                },
                {
                    label: 'Desktop PC 13th Gen',
                    value: 'Desktop PC 13th Gen',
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
};

export const newFilterOptions: Record<
    'requisitions' | 'delivery-notes',
    DataFilterOption<Record<any, any>>[]
> = {
    requisitions: [
        {
            key: 'workflowStatus',
            label: 'Workflow State',
            type: 'select',
            options: [
                { label: 'Approved by DHA', value: 'approved_by_dha' },
                {
                    label: 'Pending DHA Approval',
                    value: 'Pending DHA Approval',
                },
                {
                    label: 'Approved by Sub-County',
                    value: 'approved_by_sub-county',
                },
                { label: 'Rejected', value: 'rejected' },
                { label: 'Approved by County', value: 'approved_by_county' },
                {
                    label: 'Dispatched to County',
                    value: 'Dispatched to County',
                },
                {
                    label: 'Pending Sub County Approval',
                    value: 'Pending Sub County Approval',
                },
            ],
        },
        {
            key: 'dateRange',
            label: 'Date Range',
            type: 'dateRange',
            options: [],
        },
        {
            key: 'itemName',
            label: 'Item Name',
            type: 'select',
            options: [
                { label: 'Neon Tab 11', value: 'Neon Tab 11' },
                { label: 'Desktop PC 13th Gen', value: 'Desktop PC 13th Gen' },
                { label: 'Something Else', value: 'other' },
            ],
        },
    ],
    'delivery-notes': [
        {
            key: 'workflowStatus',
            label: 'Workflow State',
            type: 'select',
            options: [
                {
                    label: 'Dispatched by County',
                    value: 'Dispatched by County',
                },
                {
                    label: 'Dispatched by Facility',
                    value: 'Dispatched by Facility',
                },
                {
                    label: 'Dispatched by Vendor',
                    value: 'Dispatched by Vendor',
                },
            ],
        },
        {
            key: 'dateRange',
            label: 'Date Range',
            type: 'dateRange',
            options: [],
        },
    ], // <-- Fix: provide this key even if empty for now
};
