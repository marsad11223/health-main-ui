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
        title: 'Classification',
        header: 'All Classification',
        key: 'facility',
        route: ROUTES.moh.dashboard('1').facilityClassifications,
    },
    {
        title: 'Levels',
        key: 'levels',
        header: 'All Levels',
        route: ROUTES.moh.dashboard('1').facilityLevels,
    },
];
