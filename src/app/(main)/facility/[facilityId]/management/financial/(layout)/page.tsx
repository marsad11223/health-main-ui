import FacilityOwnerEContracting from '@/components/features/facility-owner/financial/e-contracting/e-contracting';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'HealthPro | Financial Management',
    other: {
        'theme-color': '#36a5a6',
    },
};

export default function FacilityOwnerFinancialPage() {
    return <FacilityOwnerEContracting />;
}
