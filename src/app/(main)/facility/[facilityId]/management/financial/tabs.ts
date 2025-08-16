import { ROUTES } from '@/lib/constants/routes';
import { BankModal } from '@/components/features/dashboard/banks/banks-modal';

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
        title: 'EContracting',
        header: 'All Health Professionals',
        key: 'financial',
        route: ROUTES.facility.dashboard('1').management.financial.contracting,
    },
    {
        title: 'Banks',
        key: 'banks',
        header: 'Banks',
        route: ROUTES.facility.dashboard('1').management.financial.banks,
        modalTitle: 'Add Banks',

        Modal: BankModal,
    },
    {
        title: 'Claims',
        key: 'claims',
        header: 'All Claims',
        route: ROUTES.facility.dashboard('1').management.financial.claims,
    },
    {
        title: 'Payments',
        key: 'payments',
        header: 'All Payments',
        route: ROUTES.facility.dashboard('1').management.financial.payments,
    },

    {
        title: 'Statements',
        key: 'statements',
        header: 'All Statements',
        route: ROUTES.facility.dashboard('1').management.financial.statements,
    },

    {
        title: 'Funds',
        key: 'funds',
        header: 'All Funds',
        route: ROUTES.facility.dashboard('1').management.financial.funds,
    },
];
