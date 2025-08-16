import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { assetsApiSlice } from './api-slices/facility/health/assets-api';
import { facilityDashboardApiSlice } from './api-slices/facility/dashboard-api';
import { shiftApi } from './api-slices/facility/shift-api';
// import { shiftSlice } from './slices/shift-slice';
import { facilityRolesApiSlice } from './api-slices/facility/role/roles-api';
import { attachmentsApiSlice } from './api-slices/attachments/attachments-slice';
import { rtkQueryErrorLogger } from './api-slices/api-error-middleware';
import { facilityUsersApiSlice } from './api-slices/facility/role/users-api';
import { facilityEmployeeApiSlice } from './api-slices/facility/health/employee-api';
import { facilityAfyaPayApiSlice } from './api-slices/facility/afyapay-api';
import { accountsApiSlice } from './api-slices/facility/accounts-api';
import { authApiSlice, authSlice } from './api-slices/auth/auth-slice';
import { paymentsApiSlice } from './api-slices/facility/payments-api';
import { facilityOwnersClaimApiSlice } from './api-slices/facility-owner/health/claims-api';
import { notificationApi } from './api-slices/regulators/notifications-api';
import { bioApiSlice } from './api-slices/regulators/bio-api';
import { mohFacilitiesApiSlice } from './api-slices/moh/moh-facilities-api';
import { chpApiSlice } from './api-slices/facility/health/chp-api';
import { birthNotificationsApiSlice } from './api-slices/facility/health/birth-notifications-api';
import { financialSliceApi } from './api-slices/facility-owner/financial-api';
import { facilityOwnerDashboardApiSlice } from './api-slices/facility-owner/dashboard-api';
import { facilityOwnersSettingsApiSlice } from './api-slices/facility-owner/settings-api';
import { facilitySettingsApiSlice } from './api-slices/facility/settings-api';
import { mohDashboardApiSlice } from './api-slices/moh/dashboard-api';
import { regulatorsDashboardApiSlice } from './api-slices/regulators/dashboard-api';
import { mohUsersApiSlice } from './api-slices/moh/users-api';
import { mohRolesApiSlice } from './api-slices/moh/roles-api';
import { regulatorRolesApiSlice } from './api-slices/regulators/roles-api';
import { regulatorUsersApiSlice } from './api-slices/regulators/users-api';
import { facilityOwnerUsersApiSlice } from './api-slices/facility-owner/role/users-api';
import { facilityOwnerRolesApiSlice } from './api-slices/facility-owner/role/roles-api';
import { facilityOwnersPaymentsApiSlice } from './api-slices/facility-owner/payments-api';
import { mohRegulatorSliceApi } from './api-slices/moh/regulators-api';
import { facilityDepartmentApiSlice } from './api-slices/facility/health/department-apis';
import { facilityServicePointsApiSlice } from './api-slices/facility/health/service-points-api';
import { facilityRequisitionApiSlice } from './api-slices/facility/health/requistions-api';
import { facilityOwnerEmployeeApiSlice } from './api-slices/facility-owner/health/employee-api';
import { dashboardOverviewApiSlice } from './api-slices/dashboard-overview/dashboard-overview-api';
import { facilityOwnerChpApiSlice } from './api-slices/facility-owner/health/chp-api';
import { facilityOwnerRegsitorApiSlice } from './api-slices/facility-owner/registor/registor-api';
import { facilityOwnerAssetsApiSlice } from './api-slices/facility-owner/health/assets-api';
import { facilityOwnerRequisitionApiSlice } from './api-slices/facility-owner/health/requistions-api';
import { facilityOwnerFacilityApiSlice } from './api-slices/facility-owner/health/facility-api';
import { facilityOwnerHealthInsuranceApiSlice } from './api-slices/facility-owner/health/insurance-api';
import { settingsApiSlice } from './api-slices/regulators/setting-api';
import { healthProfessionalsApiSlice } from './api-slices/moh/settings/settings-api';
import { healthQualificationApiSlice } from './api-slices/moh/settings/qualification-api';
import { facilityClassficationApiSlice } from './api-slices/moh/settings/classfication-api';
import { facilityLevelsApiSlice } from './api-slices/moh/settings/levels-api';
import { mohdashboardOverviewApiSlice } from './api-slices/moh/overview-api';
import { mohProfessionalApiSlice } from './api-slices/moh/professionals/professional-api';
import { fileUploadApiSlice } from './api-slices/facility/health/upload-file-api';
import { healthLicenseManagementApiSlice } from './api-slices/regulators/license/health-api';
import { professionalsApiSlice } from './api-slices/regulators/license/professional-api';
import { professionalsBioApiSlice } from './api-slices/professionals/bio-api';
import { professionalsProfileApiSlice } from './api-slices/professionals/profile/profile-api';
import { professionalsLicenseApiSlice } from './api-slices/professionals/license/license-api';
import { shiftRequestApi } from './api-slices/professionals/shift-api';
import { profileApiSlice } from './api-slices/regulators/org-profile-api';
import { professionalsChatApiSlice } from './api-slices/professionals/chat/chat-api';
import registrationReducer, {
    registerationApiSlice,
} from './api-slices/auth/registeration-slice';
import { maintenanceSchedulesApiSlice } from './api-slices/facility-owner/assets/maintainance-schedules-api';
import { facilityOwnerAssetApiSlice } from './api-slices/facility-owner/assets/assets-api';
import { facilityAssetApiSlice } from './api-slices/facility/assets/facility-assets-api';
import { facilityOwnersAssetCategoriesApiSlice } from './api-slices/facility-owner/assetCategories-api';
import { facilityOwnersRequisitionTypesApiSlice } from './api-slices/facility-owner/asset-requisition-type-api';

import { facilityOwnerSuppliersApiSlice } from './api-slices/facility-owner/assets/suppliers/suppliers-api';
import { facilityOwnerDeliveryNotesApiSlice } from './api-slices/facility-owner/assets/delivery-notes/delivery-notes-api';
import { facilityDeliveryNotesApiSlice } from './api-slices/facility/assets/delivery-notes/delivery-notes-api';
import { mohDeliveryNotesApi } from './api-slices/moh/programs/uhc/delivery-notes/delivery-notes-api';
import { mohDevicesApi } from './api-slices/moh/programs/uhc/devices/devices-api';
import { mohRequisitionsApi } from './api-slices/moh/programs/uhc/requisitions/api';
import filters from './api-slices/filters-slice';
import { FacilityRequisitionApi } from './api-slices/facility/requisitions/api';

const rootReducer = combineReducers({
    auth: authSlice.reducer,
    registerationAuth: registrationReducer,
    filters: filters,
    [registerationApiSlice.reducerPath]: registerationApiSlice.reducer,
    [assetsApiSlice.reducerPath]: assetsApiSlice.reducer,
    [facilityDashboardApiSlice.reducerPath]: facilityDashboardApiSlice.reducer,
    [shiftApi.reducerPath]: shiftApi.reducer,
    // [shiftSlice.reducerPath]: shiftSlice.reducer,
    [facilityRolesApiSlice.reducerPath]: facilityRolesApiSlice.reducer,
    [attachmentsApiSlice.reducerPath]: attachmentsApiSlice.reducer,
    [facilityUsersApiSlice.reducerPath]: facilityUsersApiSlice.reducer,
    [facilityEmployeeApiSlice.reducerPath]: facilityEmployeeApiSlice.reducer,
    [facilityAfyaPayApiSlice.reducerPath]: facilityAfyaPayApiSlice.reducer,
    [accountsApiSlice.reducerPath]: accountsApiSlice.reducer,
    [authApiSlice.reducerPath]: authApiSlice.reducer,
    [paymentsApiSlice.reducerPath]: paymentsApiSlice.reducer,
    [facilityOwnersClaimApiSlice.reducerPath]:
        facilityOwnersClaimApiSlice.reducer,
    [notificationApi.reducerPath]: notificationApi.reducer,
    [settingsApiSlice.reducerPath]: settingsApiSlice.reducer,
    [facilityOwnersSettingsApiSlice.reducerPath]:
        facilityOwnersSettingsApiSlice.reducer,
    [facilitySettingsApiSlice.reducerPath]: facilitySettingsApiSlice.reducer,
    [bioApiSlice.reducerPath]: bioApiSlice.reducer,
    [mohFacilitiesApiSlice.reducerPath]: mohFacilitiesApiSlice.reducer,
    [chpApiSlice.reducerPath]: chpApiSlice.reducer,
    [birthNotificationsApiSlice.reducerPath]:
        birthNotificationsApiSlice.reducer,
    [financialSliceApi.reducerPath]: financialSliceApi.reducer,
    [facilityOwnerDashboardApiSlice.reducerPath]:
        facilityOwnerDashboardApiSlice.reducer,
    [mohDashboardApiSlice.reducerPath]: mohDashboardApiSlice.reducer,
    [regulatorsDashboardApiSlice.reducerPath]:
        regulatorsDashboardApiSlice.reducer,
    [mohUsersApiSlice.reducerPath]: mohUsersApiSlice.reducer,
    [mohRolesApiSlice.reducerPath]: mohRolesApiSlice.reducer,
    [regulatorUsersApiSlice.reducerPath]: regulatorUsersApiSlice.reducer,
    [regulatorRolesApiSlice.reducerPath]: regulatorRolesApiSlice.reducer,
    [facilityOwnerUsersApiSlice.reducerPath]:
        facilityOwnerUsersApiSlice.reducer,
    [facilityOwnerRolesApiSlice.reducerPath]:
        facilityOwnerRolesApiSlice.reducer,
    [facilityOwnersPaymentsApiSlice.reducerPath]:
        facilityOwnersPaymentsApiSlice.reducer,
    [mohRegulatorSliceApi.reducerPath]: mohRegulatorSliceApi.reducer,
    [facilityDepartmentApiSlice.reducerPath]:
        facilityDepartmentApiSlice.reducer,
    [facilityServicePointsApiSlice.reducerPath]:
        facilityServicePointsApiSlice.reducer,
    [facilityRequisitionApiSlice.reducerPath]:
        facilityRequisitionApiSlice.reducer,
    [facilityOwnerEmployeeApiSlice.reducerPath]:
        facilityOwnerEmployeeApiSlice.reducer,
    [dashboardOverviewApiSlice.reducerPath]: dashboardOverviewApiSlice.reducer,
    [facilityOwnerChpApiSlice.reducerPath]: facilityOwnerChpApiSlice.reducer,
    [facilityOwnerRegsitorApiSlice.reducerPath]:
        facilityOwnerRegsitorApiSlice.reducer,
    [facilityOwnerAssetsApiSlice.reducerPath]:
        facilityOwnerAssetsApiSlice.reducer,
    [facilityOwnerRequisitionApiSlice.reducerPath]:
        facilityOwnerRequisitionApiSlice.reducer,
    [facilityOwnerFacilityApiSlice.reducerPath]:
        facilityOwnerFacilityApiSlice.reducer,
    [facilityOwnerHealthInsuranceApiSlice.reducerPath]:
        facilityOwnerHealthInsuranceApiSlice.reducer,
    [healthProfessionalsApiSlice.reducerPath]:
        healthProfessionalsApiSlice.reducer,
    [healthQualificationApiSlice.reducerPath]:
        healthQualificationApiSlice.reducer,
    [facilityClassficationApiSlice.reducerPath]:
        facilityClassficationApiSlice.reducer,
    [facilityLevelsApiSlice.reducerPath]: facilityLevelsApiSlice.reducer,
    [mohdashboardOverviewApiSlice.reducerPath]:
        mohdashboardOverviewApiSlice.reducer,
    [mohProfessionalApiSlice.reducerPath]: mohProfessionalApiSlice.reducer,
    [fileUploadApiSlice.reducerPath]: fileUploadApiSlice.reducer,
    [healthLicenseManagementApiSlice.reducerPath]:
        healthLicenseManagementApiSlice.reducer,
    [professionalsApiSlice.reducerPath]: professionalsApiSlice.reducer,
    [professionalsBioApiSlice.reducerPath]: professionalsBioApiSlice.reducer,
    [professionalsProfileApiSlice.reducerPath]:
        professionalsProfileApiSlice.reducer,
    [professionalsLicenseApiSlice.reducerPath]:
        professionalsLicenseApiSlice.reducer,
    [shiftRequestApi.reducerPath]: shiftRequestApi.reducer,
    [profileApiSlice.reducerPath]: profileApiSlice.reducer,
    [professionalsChatApiSlice.reducerPath]: professionalsChatApiSlice.reducer,
    [maintenanceSchedulesApiSlice.reducerPath]:
        maintenanceSchedulesApiSlice.reducer,
    [facilityOwnerAssetApiSlice.reducerPath]:
        facilityOwnerAssetApiSlice.reducer,
    [facilityAssetApiSlice.reducerPath]: facilityAssetApiSlice.reducer,
    [facilityOwnersAssetCategoriesApiSlice.reducerPath]:
        facilityOwnersAssetCategoriesApiSlice.reducer,
    [facilityOwnersRequisitionTypesApiSlice.reducerPath]:
        facilityOwnersRequisitionTypesApiSlice.reducer,
    [facilityOwnerSuppliersApiSlice.reducerPath]:
        facilityOwnerSuppliersApiSlice.reducer,
    [facilityOwnerDeliveryNotesApiSlice.reducerPath]:
        facilityOwnerDeliveryNotesApiSlice.reducer,
    [facilityDeliveryNotesApiSlice.reducerPath]:
        facilityDeliveryNotesApiSlice.reducer,
    [mohDeliveryNotesApi.reducerPath]: mohDeliveryNotesApi.reducer,
    [mohDevicesApi.reducerPath]: mohDevicesApi.reducer,
    [mohRequisitionsApi.reducerPath]: mohRequisitionsApi.reducer,
    [FacilityRequisitionApi.reducerPath]: FacilityRequisitionApi.reducer,
});

const persistConfig = {
    key: 'healthpro',
    storage,
    whitelist: [authSlice.reducerPath],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    devTools: process.env.NODE_ENV !== 'production',
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
            },
        }).concat(
            authApiSlice.middleware,
            registerationApiSlice.middleware,
            assetsApiSlice.middleware,
            facilityDashboardApiSlice.middleware,
            shiftApi.middleware,
            facilityRolesApiSlice.middleware,
            attachmentsApiSlice.middleware,
            notificationApi.middleware,
            facilityUsersApiSlice.middleware,
            facilityEmployeeApiSlice.middleware,
            facilityAfyaPayApiSlice.middleware,
            accountsApiSlice.middleware,
            paymentsApiSlice.middleware,
            facilityOwnersClaimApiSlice.middleware,
            settingsApiSlice.middleware,
            facilityOwnersSettingsApiSlice.middleware,
            facilitySettingsApiSlice.middleware,
            bioApiSlice.middleware,
            mohFacilitiesApiSlice.middleware,
            chpApiSlice.middleware,
            birthNotificationsApiSlice.middleware,
            financialSliceApi.middleware,
            facilityOwnerDashboardApiSlice.middleware,
            mohDashboardApiSlice.middleware,
            regulatorsDashboardApiSlice.middleware,
            mohUsersApiSlice.middleware,
            mohRolesApiSlice.middleware,
            regulatorUsersApiSlice.middleware,
            regulatorRolesApiSlice.middleware,
            facilityOwnerUsersApiSlice.middleware,
            facilityOwnerRolesApiSlice.middleware,
            facilityOwnersPaymentsApiSlice.middleware,
            mohRegulatorSliceApi.middleware,
            facilityDepartmentApiSlice.middleware,
            facilityServicePointsApiSlice.middleware,
            facilityRequisitionApiSlice.middleware,
            facilityOwnerEmployeeApiSlice.middleware,
            dashboardOverviewApiSlice.middleware,
            facilityOwnerChpApiSlice.middleware,
            facilityOwnerRegsitorApiSlice.middleware,
            facilityOwnerAssetsApiSlice.middleware,
            facilityOwnerRequisitionApiSlice.middleware,
            facilityOwnerFacilityApiSlice.middleware,
            facilityOwnerHealthInsuranceApiSlice.middleware,
            healthProfessionalsApiSlice.middleware,
            healthQualificationApiSlice.middleware,
            facilityClassficationApiSlice.middleware,
            facilityLevelsApiSlice.middleware,
            mohdashboardOverviewApiSlice.middleware,
            mohProfessionalApiSlice.middleware,
            fileUploadApiSlice.middleware,
            healthLicenseManagementApiSlice.middleware,
            professionalsApiSlice.middleware,
            professionalsBioApiSlice.middleware,
            professionalsProfileApiSlice.middleware,
            professionalsLicenseApiSlice.middleware,
            shiftRequestApi.middleware,
            profileApiSlice.middleware,
            professionalsChatApiSlice.middleware,
            maintenanceSchedulesApiSlice.middleware,
            facilityOwnerAssetApiSlice.middleware,
            facilityAssetApiSlice.middleware,
            facilityOwnersAssetCategoriesApiSlice.middleware,
            facilityOwnersRequisitionTypesApiSlice.middleware,
            facilityOwnerSuppliersApiSlice.middleware,
            facilityOwnerDeliveryNotesApiSlice.middleware,
            facilityDeliveryNotesApiSlice.middleware,
            mohDeliveryNotesApi.middleware,
            mohDevicesApi.middleware,
            mohRequisitionsApi.middleware,
            FacilityRequisitionApi.middleware,
            rtkQueryErrorLogger, // Error logger middleware for RTK Query
        ),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
