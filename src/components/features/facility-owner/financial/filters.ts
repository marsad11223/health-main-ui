import { DataFilterOption } from '@/components/common/data-filter-modal';
import { CHPBankForm } from '@/lib/constants/schema';
import {
    ClaimsData,
    EContractingData,
    FacilityImprovementFundData,
    StatementsData,
} from '@/types/types';

export const FinancialsFilterOptions: Record<string, DataFilterOption<any>[]> =
    {
        financial: [
            {
                label: 'Status',
                key: 'status',
                options: [
                    { value: 'Active', label: 'Active' },
                    { value: 'Expiring Soon', label: 'Expired' },
                ],
            },
            {
                label: 'Type',
                key: 'type',
                options: [
                    { value: 'type1', label: 'Type 1' },
                    { value: 'type2', label: 'Type 2' },
                ],
            },
        ] as DataFilterOption<EContractingData>[],
        banks: [
            {
                label: 'Bank Name',
                key: 'bankName',
                options: [
                    { value: 'ABC Bank', label: 'ABC Bank' },
                    { value: 'XYZ Bank', label: 'XYZ Bank' },
                ],
            },
        ] as DataFilterOption<CHPBankForm>[],
        claims: [
            {
                label: 'Status',
                key: 'status',
                options: [
                    { value: 'Queued', label: 'Queued' },
                    { value: 'Approved', label: 'Approved' },
                    { value: 'Rejected', label: 'Rejected' },
                ],
            },
        ] as DataFilterOption<ClaimsData>[],
        payments: [
            {
                label: 'Status',
                key: 'status',
                options: [
                    { value: 'Successful', label: 'Successful' },
                    { value: 'Failed', label: 'Failed' },
                    { value: 'Pending Clearance', label: 'Pending Clearance' },
                ],
            },
        ] as DataFilterOption<any>[],
        statements: [
            {
                label: 'Insurance Company',
                key: 'insuranceCompany',
                options: [
                    { value: 'SHA', label: 'SHA' },
                    { value: 'Jubilee', label: 'Jubilee' },
                ],
            },
        ] as DataFilterOption<StatementsData>[],
        funds: [
            {
                label: 'Facility Name',
                key: 'facilityName',
                options: [
                    { value: 'Machakos Level 5', label: 'Machakos ' },
                    { value: 'Mwala Dispensary', label: 'Mwala ' },
                ],
            },
        ] as DataFilterOption<FacilityImprovementFundData>[],
    };
