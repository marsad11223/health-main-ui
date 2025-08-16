import { axiosBaseQuery } from '@/lib/api';
import {
    ApiResponseForRegulator,
    ApiResponseWithPagination,
    License,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

interface CreateLicenseData {
    data: any;
    activeTab: number;
}

interface GetLicencesParams {
    currentTab: number;
    page: number;
    limit: number;
    id: string;
    search: string;
}

export const settingsApiSlice = createApi({
    reducerPath: 'settingsSliceApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['licences'],
    endpoints: (build) => ({
        createLicense: build.mutation<
            ApiResponseForRegulator<License>,
            CreateLicenseData
        >({
            query: (data) => ({
                url: `/regulators/settings/`,
                method: 'POST',
                data,
            }),
        }),
        getLicences: build.query<
            ApiResponseWithPagination<License>,
            GetLicencesParams
        >({
            query: (data) => ({
                url: `/regulators/settings/`,
                params: {
                    currentTab: data.currentTab,
                    page: data.page || 1,
                    limit: data.limit,
                    search: data.search,
                },
            }),
        }),

        getSingleLicense: build.mutation<
            ApiResponseForRegulator,
            { id: string; currentTab: number }
        >({
            query: (data) => ({
                url: `/regulators/settings/`,
                method: 'GET',
                params: {
                    id: data?.id,
                    currentTab: data?.currentTab,
                },
            }),
        }),

        deleteLicense: build.mutation<
            ApiResponseForRegulator,
            { roleId: string; currentTab: number }
        >({
            query: (data) => ({
                url: `/regulators/settings/`,
                method: 'DELETE',
                data,
            }),
        }),
        updateRegulatorLicences: build.mutation<
            ApiResponseForRegulator<License>,
            CreateLicenseData
        >({
            query: (data) => ({
                url: `/regulators/settings/`,
                method: 'PUT',
                data,
                headers: {
                    'Content-Type': 'application/json',
                },
            }),
        }),
    }),
});

export const {
    useGetLicencesQuery,
    useCreateLicenseMutation,
    useDeleteLicenseMutation,
    useGetSingleLicenseMutation,
    useUpdateRegulatorLicencesMutation,
} = settingsApiSlice;
