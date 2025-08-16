import { ClustersModal } from '@/components/features/dashboard/clusters/clusters-modal';

interface ModalProps {
    open: boolean;
    formId: string | undefined;
    title: string;
    onOpenChange: () => void;
}

export type RouteConfig = {
    title: string;
    description: string;
    buttonTitle?: string;
    Modal?: React.ComponentType<ModalProps>;
    modalTitle?: string;
    search: boolean;
};

export const routes: Record<string, RouteConfig> = {
    '/settings': {
        title: 'Settings',
        description: 'Configure Your Healthpro Settings',
        search: false,
    },
    '/clusters': {
        title: 'Clusters',
        description: 'Configure Your Healthpro Settings',
        buttonTitle: 'New Cluster',
        modalTitle: 'Add Cluster',
        Modal: ClustersModal,
        search: true,
    },
    '/notifications': {
        title: 'Notification Settings',
        description: 'Configure Your Notification Settings',
        search: false,
    },
    '/security': {
        title: 'Security Settings',
        description: 'Configure Your Security Settings',
        search: false,
    },
    '/account': {
        title: 'Account Settings',
        description: 'Configure Your Account Settings',
        search: false,
    },
};
