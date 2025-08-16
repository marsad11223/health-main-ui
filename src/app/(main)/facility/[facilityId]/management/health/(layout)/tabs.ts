import ChpFormModal from '@/components/features/facility/health/chp/chp-formModal';
import { ViewAssetModal } from '@/components/features/facility/health/asset/view-asset-modal';
import { DepartmentModal } from '@/components/features/facility/health/departments/departments-modal';
import { ServicePointsModal } from '@/components/features/dashboard/service-points-modal/service-points-modal';
import { BirthNotificationModal } from '@/components/features/facility/health/birth-notifications/birth-notification-modal';
import RequisitionsFormModal from '@/components/features/facility/health/Requisitions/requisitions-form-modal';
import { ROUTES } from '@/lib/constants/routes';
interface Tab {
    title: string;
    modalTitle?: string;
    header?: string;
    key: string;
    route: string;
    Modal?: React.ComponentType<any>;
    features: ('addButton' | 'bulkUpload')[];
}

export const TABS: Tab[] = [
    {
        title: 'Health Professionals',
        header: 'All Health Professionals',
        key: 'health',
        route: ROUTES.facility.dashboard('1').management.health.health,
        features: ['addButton'],
    },
    {
        title: 'CHPs',
        key: 'chps',
        header: '',
        route: ROUTES.facility.dashboard('1').management.health.chps,
        modalTitle: 'Add a Community health Partner',
        features: ['addButton', 'bulkUpload'],
        Modal: ChpFormModal,
    },
    {
        title: 'Assets',
        key: 'assets',
        header: 'All Assets',
        modalTitle: 'Add an Asset',
        route: ROUTES.facility.dashboard('1').management.health.assets,
        Modal: ViewAssetModal,
        features: ['addButton', 'bulkUpload'],
    },
    {
        title: 'Departments',
        modalTitle: 'Add Department',
        key: 'departments',
        header: '',
        Modal: DepartmentModal,
        route: ROUTES.facility.dashboard('1').management.health.departments,
        features: ['addButton', 'bulkUpload'],
    },
    {
        title: 'Service Points',
        modalTitle: 'Add Service Point',
        key: 'service-points',
        header: '',
        Modal: ServicePointsModal,
        route: ROUTES.facility.dashboard('1').management.health.servicePoints,
        features: ['addButton', 'bulkUpload'],
    },
    {
        title: 'Birth Notification',
        key: 'birth-notifications',
        modalTitle: 'Add Birth Notification Request',
        header: 'All Birthday Notifications',
        route: ROUTES.facility.dashboard('1').management.health
            .birthNotifications,
        Modal: BirthNotificationModal,
        features: ['addButton', 'bulkUpload'],
    },
    {
        title: 'Requisitions',
        key: 'requisitions',
        modalTitle: 'New Requisition',
        header: 'All Requisitions',
        route: ROUTES.facility.dashboard('1').management.health.requisitions,
        Modal: RequisitionsFormModal,
        features: ['addButton', 'bulkUpload'],
    },
];
