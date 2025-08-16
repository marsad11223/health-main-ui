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
        title: 'Personal Settings',
        header: 'personalSettings',
        key: 'settings',
        route: ROUTES.professionals.dashboard('1').settings.personalSettings,
    },
    {
        title: 'Security',
        key: 'security',
        header: 'security',
        route: ROUTES.professionals.dashboard('1').settings.security,
    },
    {
        title: 'Notifications',
        key: 'notifications',
        header: 'notifications',
        route: ROUTES.professionals.dashboard('1').settings.notifications,
    },
    {
        title: 'Activity',
        key: 'activity',
        header: 'activity',
        route: ROUTES.professionals.dashboard('1').settings.activity,
    },
];
