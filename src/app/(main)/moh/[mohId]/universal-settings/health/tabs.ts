import AddCadresModal from '@/components/features/moh/moh-settings/professional/cadres-modal';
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
        title: 'Cadres',
        header: 'All Cadres',
        key: 'health',
        route: ROUTES.moh.dashboard('1').professioanlCadres,
        modalTitle: 'Add Cadre',
        Modal: AddCadresModal,
    },
    {
        title: 'Qualifications',
        key: 'qualification',
        header: 'All Qualifications',
        route: ROUTES.moh.dashboard('1').professionalQualification,
    },
];
