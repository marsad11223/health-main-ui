import ChpFormModal from '@/components/features/facility-owner/health/chp/chp-formModal';
import { ViewAssetModal } from '@/components/features/facility-owner/health/asset/view-asset-modal';
import RequisitionsFormModal from '@/components/features/facility-owner/health/Requisitions/requisitions-form-modal';
import FacilityConfirmModal from '@/components/features/health/facility-owner/facilities/facility-confirm-modal';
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
        title: 'Health Professionals',
        header: 'All Health Professionals',
        key: 'health',
        route: ROUTES.facilityOwner.dashboard('1').management.health.health,
    },
    {
        title: 'CHPs',
        key: 'chps',
        header: '',
        route: ROUTES.facilityOwner.dashboard('1').management.health.chps,
        modalTitle: 'Add a Community health Partner',

        Modal: ChpFormModal,
    },
    {
        title: 'Health Facilities',
        key: 'facilities',
        header: '',
        route: ROUTES.facilityOwner.dashboard('1').management.health.facilities,
        modalTitle: 'Add Health Facilities',

        Modal: FacilityConfirmModal,
    },
    {
        title: 'Assets',
        key: 'assets',
        header: 'All Assets',
        modalTitle: 'Add an Asset',
        route: ROUTES.facilityOwner.dashboard('1').management.health.assets,
        Modal: ViewAssetModal,
    },

    {
        title: 'Requisitions',
        key: 'requisitions',
        modalTitle: 'New Requisition',
        header: 'All Requisitions',
        route: ROUTES.facilityOwner.dashboard('1').management.health
            .requisitions,
        Modal: RequisitionsFormModal,
    },

    {
        title: 'Insurance',
        key: 'insurance',
        modalTitle: 'New Insurance',
        header: 'All Insurances',
        route: ROUTES.facilityOwner.dashboard('1').management.health.insurance,
    },
];
