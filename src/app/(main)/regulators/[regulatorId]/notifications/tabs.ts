import AddNotificationModal from '@/components/features/dashboard/notification-hub/add-notification-modal';
import { ROUTES } from '@/lib/constants/routes';

interface Tab {
    title: string;
    modalTitle?: string;
    header: string;
    key: string;
    route: string;
    Modal?: React.ComponentType<any>;
}

export const NotificationHubTabs: Tab[] = [
    {
        title: 'My Notifications',
        header: 'My Notifications',
        key: 'notifications',
        route: ROUTES.regulator.dashboard('1').notification.notifications,
        Modal: AddNotificationModal,
        modalTitle: 'License Renewal Reminder',
    },
    {
        title: 'Sent Notifications',
        key: 'sent-notification',
        header: '',
        route: ROUTES.regulator.dashboard('1').notification.sentNotifications,
    },
];
