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
        title: 'Assets',
        key: 'assets',
        header: 'All Assets',
        route: ROUTES.facility.dashboard('1').management.assets.assets,
    },
    {
        title: 'Requisitions',
        key: 'requisitions',
        header: 'All Requisitions',
        route: ROUTES.facility.dashboard('1').management.assets.requisitions,
    },
    {
        title: 'Delivery Notes',
        key: 'delivery-notes',
        header: 'All Delivery Notes',
        route: ROUTES.facility.dashboard('1').management.assets.deliveryNotes,
    },
    {
        title: 'RMA',
        key: 'rma',
        header: 'Return Merchandise Authorization',
        route: ROUTES.facility.dashboard('1').management.assets.rma,
    },
    {
        title: 'Suppliers',
        key: 'suppliers',
        header: 'All Suppliers',
        route: ROUTES.facility.dashboard('1').management.assets.suppliers,
    },
    {
        title: 'Maintenance Schedules',
        key: 'maintenance-schedules',
        header: 'All Maintenance Schedules',
        route: ROUTES.facility.dashboard('1').management.assets
            .maintenanceSchedule,
    },
    {
        title: 'Configurations',
        key: 'configurations',
        header: 'Asset Configurations',
        route: ROUTES.facility.dashboard('1').management.assets.configurations,
    },
];
