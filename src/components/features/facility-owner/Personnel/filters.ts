import {
    FacilityDepartments,
    FacilityEmployee,
    Requisition,
} from '@/types/types';
import { Asset } from '@/components/features/facility/health/asset/asset-schemas';
import { CHP } from '@/components/features/facility/health/chp/chp-schemas';
import { DataFilterOption } from '@/components/common/data-filter-modal';
export const personnelfilterOptions: Record<string, DataFilterOption<any>[]> = {
    personnel: [
        {
            label: 'Cadre Type',
            key: 'cadreType',
            options: [
                {
                    label: 'Specialist',
                    value: 'Specialist',
                },
                {
                    label: 'General Practice',
                    value: 'General Practice',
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
                {
                    label: 'Inactive',
                    value: 'Inactive',
                },
            ],
        },
    ] as DataFilterOption<FacilityEmployee>[],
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
    ] as DataFilterOption<CHP>[],
    assets: [
        {
            label: 'Manufacturer',
            key: 'manufacturer',
            options: [
                {
                    label: 'Philips',
                    value: 'Philips',
                },
                {
                    label: 'Samsung',
                    value: 'Samsung',
                },
            ],
        },
        {
            label: 'Equipment Type',
            key: 'equipmentType',
            options: [
                {
                    label: 'Imaging',
                    value: 'Imaging',
                },
                {
                    label: 'Life Support',
                    value: 'Life Support',
                },
            ],
        },
    ] as DataFilterOption<Asset>[],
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
    ] as DataFilterOption<FacilityDepartments>[],
    requisitions: [
        {
            label: 'Item Name',
            key: 'itemName',
            options: [
                {
                    label: 'Laptops',
                    value: 'Laptops',
                },
                {
                    label: 'Tablets',
                    value: 'Tablets',
                },
            ],
        },
    ] as DataFilterOption<Requisition>[],
};
