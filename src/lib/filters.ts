import { DataFilterOption } from '@/components/common/data-filter-modal';

const WORKFLOW_STATE = [
    { label: 'Facility Submission', value: 'Facility Submission' },
    { label: 'Sub County Approval', value: 'Sub County Approval' },
    { label: 'County Approval', value: 'County Approval' },
    { label: 'DHA Approval', value: 'DHA Approval' },
    { label: 'Dispatch to County', value: 'Dispatch to County' },
    { label: 'Receipt by County', value: 'Receipt by County' },
    {
        label: 'Dispatch to Facility',
        value: 'Dispatch to Facility',
    },
    { label: 'Receipt by Facility', value: 'Receipt by Facility' },
];

export const newFilterOptions: Record<
    string, // key for the filter group
    DataFilterOption<Record<any, any>>[]
> = {
    // Facility - Assets
    requisitions_HF: [
        {
            key: 'workflow_state',
            label: 'Workflow State',
            type: 'select',
            options: WORKFLOW_STATE,
        },
        {
            key: 'dateRange',
            label: 'Date Range',
            type: 'dateRange',
            options: [],
        },
        {
            key: 'facilityName',
            label: 'Facility Name',
            type: 'select',
            options: [
                {
                    label: 'Makueni Health Centre',
                    value: 'Makueni Health Centre',
                },
            ],
        },
        {
            key: 'itemName',
            label: 'Item Name',
            type: 'select',
            options: [
                { label: 'Neon Tab 11', value: 'Neon Tab 11' },
                {
                    label: 'Desktop PC 13th Gen',
                    value: 'Desktop PC 13th Gen',
                },
                { label: 'Something Else', value: 'other' },
            ],
        },
    ],
    'delivery-notes_HF': [
        {
            key: 'workflow_state',
            label: 'Workflow State',
            type: 'select',
            options: WORKFLOW_STATE,
        },
        {
            key: 'dateRange',
            label: 'Date Range',
            type: 'dateRange',
            options: [],
        },
    ],
    // Facility Owner - Assets
    requisitions: [
        {
            key: 'workflow_state',
            label: 'Workflow State',
            type: 'select',
            options: WORKFLOW_STATE,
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
                {
                    label: 'Desktop PC 13th Gen',
                    value: 'Desktop PC 13th Gen',
                },
                { label: 'Something Else', value: 'other' },
            ],
        },
    ],
    'delivery-notes': [
        {
            key: 'workflow_state',
            label: 'Workflow State',
            type: 'select',
            options: WORKFLOW_STATE,
        },
        {
            key: 'dateRange',
            label: 'Date Range',
            type: 'dateRange',
            options: [],
        },
    ],
    requisitions_moh: [
        {
            key: 'dateRange',
            label: 'Date Range',
            type: 'dateRange',
            options: [],
        },
    ],
    'delivery-notes_moh': [
        {
            key: 'status',
            label: 'status',
            type: 'select',
            options: [
                { label: 'Dispatched', value: 'dispatched' },
                {
                    label: 'Delivered',
                    value: 'delivered',
                },
            ],
        },
        {
            key: 'dateRange',
            label: 'Date Range',
            type: 'dateRange',
            options: [],
        },
    ],

    // MOH - Assets - Requisitions - sub-county
    requisitions_sub_county_moh: [
        {
            key: 'workflow_state',
            label: 'Workflow State',
            type: 'select',
            options: WORKFLOW_STATE,
        },
        {
            key: 'dateRange',
            label: 'Date Range',
            type: 'dateRange',
            options: [],
        },
        {
            key: 'facilityName',
            label: 'Facility Name',
            type: 'select',
            options: [
                {
                    label: 'Makueni Health Centre',
                    value: 'Makueni Health Centre',
                },
            ],
        },
        {
            key: 'itemName',
            label: 'Item Name',
            type: 'select',
            options: [
                { label: 'Neon Tab 11', value: 'Neon Tab 11' },
                {
                    label: 'Desktop PC 13th Gen',
                    value: 'Desktop PC 13th Gen',
                },
                { label: 'Something Else', value: 'other' },
            ],
        },
    ],
};
