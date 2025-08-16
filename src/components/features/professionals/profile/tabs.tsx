'use client';

import LayoutTabs from '@/components/common/layout-tabs';
import { ROUTES } from '@/lib/constants/routes';

export default function ProfileTabs() {
    const tabs = [
        {
            title: 'Employment Management',
            route: ROUTES.professionals.dashboard('1').profile
                .employmentManagement,
            header: '',
            key: 'profile',
        },
        {
            title: 'License Management',
            route: ROUTES.professionals.dashboard('1').profile
                .licenseManagement,
            header: '',
            key: 'license',
        },
        {
            title: 'CPD Accreditation',
            route: ROUTES.professionals.dashboard('1').profile.cpdAccreditation,
            header: '',
            key: 'cpd',
        },
        {
            title: 'Education Management',
            route: ROUTES.professionals.dashboard('1').profile
                .educationManagement,
            header: '',
            key: 'education',
        },
    ];

    return (
        <nav className="flex gap-4 border-b pb-2">
            <LayoutTabs TABS={tabs} />
        </nav>
    );
}
