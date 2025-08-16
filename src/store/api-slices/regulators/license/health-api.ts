import {
    ApiResponseWithPagination,
    ApiFilterQuery,
    HealthFacilities,
    ApiResponse,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/api';
import { HealthFacilityLicenseFormSchema } from '@/lib/constants/schema';

export const healthLicenseManagementApiSlice = createApi({
    reducerPath: 'healthLicenseApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['employee'],
    endpoints: (build) => ({
        gethealthFacilities: build.query<
            ApiResponseWithPagination<HealthFacilities>,
            {
                page: string;
                limit: number;
                search?: string;
                filters?: ApiFilterQuery<HealthFacilities>;
            }
        >({
            query: (data) => ({
                url: `/regulators/license/health`,
                params: {
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                    filters: data.filters,
                },
            }),
        }),

        //
        createHealthFacility: build.mutation<
            ApiResponse<HealthFacilityLicenseFormSchema>,
            HealthFacilityLicenseFormSchema
        >({
            query: (data) => ({
                url: `/regulators/license/health`,
                method: 'POST',
                data,
            }),
        }),
        getHealthFacilityDetails: build.query<
            ApiResponseWithPagination<HealthFacilityLicenseFormSchema>,
            { idNumber: string }
        >({
            query: (data) => ({
                url: `/regulators/license/health`,
                method: 'GET',
                params: {
                    id: data?.idNumber,
                },
            }),
        }),
        updateHealthProfessionals: build.mutation<
            ApiResponse<HealthFacilityLicenseFormSchema>,
            HealthFacilityLicenseFormSchema
        >({
            query: (data) => ({
                url: `/regulators/license/health`,
                method: 'PUT',
                data,
            }),
        }),
    }),
});

export const {
    useGethealthFacilitiesQuery,
    useCreateHealthFacilityMutation,
    useGetHealthFacilityDetailsQuery,
    useUpdateHealthProfessionalsMutation,
} = healthLicenseManagementApiSlice;
