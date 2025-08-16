import { ROUTES } from '@/lib/constants/routes';

interface Tab {
    title: string;
    modalTitle?: string;
    header: string;
    key: string;
    route: string;
    Modal?: React.ComponentType<any>;
}

export const TABS: Tab[] = [
    {
        title: 'Health Professionals',
        header: 'All Health Professionals',
        key: 'license',
        route: ROUTES.regulator.dashboard('1').licenseManagement
            .healthProfessionals,
        modalTitle: 'Add Community Health Partner',
    },
    {
        title: 'Health Facilities',
        key: 'health',
        header: 'All Health Facilities',
        route: ROUTES.regulator.dashboard('1').licenseManagement
            .healthFacilities,
    },
    {
        title: 'Education Facilities',
        key: 'education',
        header: 'All Education Facilities',
        route: ROUTES.regulator.dashboard('1').licenseManagement
            .educationFacilities,
    },

    {
        title: 'CPD Providers',
        key: 'cpd',
        header: 'All Assets',
        route: ROUTES.regulator.dashboard('1').licenseManagement.cpdProviders,
    },
];
