import MaintenanceScheduleModal from './(layout)/maintenance-schedules/maintenance-schedule-modal';
import AssetsSelectModal from '@/components/features/facility-owner/assets/asset-select-modal';
import { SuppliersModal } from '@/components/features/dashboard/assets/suppliers/suppliers-modal';
import { ROUTES } from '@/lib/constants/routes';
import RMAModal from '@/components/features/facility-owner/facility/health-facility/common/rma-form-modal';
import AssetCategoryModal from './(layout)/configurations/_components/AssetCategoryModal';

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
        Modal: AssetsSelectModal,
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
        Modal: RMAModal,
        modalTitle: '',
    },
    {
        title: 'Suppliers',
        key: 'suppliers',
        header: 'All Suppliers',
        route: ROUTES.facility.dashboard('1').management.assets.suppliers,
        Modal: SuppliersModal,
        modalTitle: 'Add Supplier',
    },
    {
        title: 'Maintenance Schedules',
        key: 'maintenance-schedules',
        header: 'All Maintenance Schedules',
        route: ROUTES.facility.dashboard('1').management.assets
            .maintenanceSchedule,
        Modal: MaintenanceScheduleModal,
    },
    {
        title: 'Configurations',
        key: 'configurations',
        header: 'Asset Configurations',
        route: ROUTES.facility.dashboard('1').management.assets.configurations,
        Modal: AssetCategoryModal,
    },
];
