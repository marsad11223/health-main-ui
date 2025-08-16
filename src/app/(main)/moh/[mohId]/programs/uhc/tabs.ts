import { ROUTES } from '@/lib/constants/routes';

interface Tab {
    title: string;
    modalTitle?: string;
    header: string;
    key: string;
    route: string;
    Modal?: React.ComponentType<any>;
    features: ('addButton' | 'bulkUpload')[];
}

export const TABS: Tab[] = [
    {
        title: 'Device Management',
        key: 'devices',
        header: 'All Devices',
        route: ROUTES.moh.dashboard('1').programs.uhc.devices,
        features: ['addButton', 'bulkUpload'],
    },
    {
        title: 'Requisitions',
        key: 'requisitions',
        header: 'All Requisitions',
        route: ROUTES.moh.dashboard('1').programs.uhc.requisitions,
        features: [],
    },
    {
        title: 'Purchase Orders',
        key: 'purchase-orders',
        header: 'All Purchase Orders',
        route: ROUTES.moh.dashboard('1').programs.uhc.purchaseOrders,
        features: [],
    },
    {
        title: 'Delivery Notes',
        key: 'delivery-notes',
        header: 'All Delivery Notes',
        route: ROUTES.moh.dashboard('1').programs.uhc.deliveryNotes,
        features: [],
    },
    {
        title: 'Maintenance',
        key: 'maintenance',
        header: 'Maintenance Management',
        route: ROUTES.moh.dashboard('1').programs.uhc.maintenance,
        features: [],
    },
];
