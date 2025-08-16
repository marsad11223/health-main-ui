import { FacilityOwnerFacility } from '@/lib/constants/schema';
import { axiosBaseQuery } from '@/lib/api';
import {
    ApiFilterQuery,
    ApiResponse,
    ApiResponseWithPagination,
    Facility,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityOwnerFacilityApiSlice = createApi({
    reducerPath: 'facilityOwnerFacilityApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/' }),
    tagTypes: ['facility'],
    endpoints: (builder) => ({
        verifyFacilityOwner: builder.mutation<
            ApiResponse<Facility>,
            { Facility: Omit<Facility, 'id'> }
        >({
            query: (data) => ({
                url: `api/facility-owner/management/health/facility/verify`,
                method: 'POST',
                data,
            }),
        }),

        getFacilities: builder.query<
            ApiResponseWithPagination<Facility>,
            {
                id?: string;
                page?: number;
                limit?: number;
                search?: string;
                filters?: ApiFilterQuery<Facility>;
            }
        >({
            query: (params) => ({
                url: `api/facility-owner/management/health/facility`,
                params,
            }),
        }),

        createNewFacility: builder.mutation<
            ApiResponse<FacilityOwnerFacility>,
            FacilityOwnerFacility // TODO: check agina
        >({
            query: (data) => ({
                url: `api/facility-owner/management/health/facility`,
                method: 'POST',
                data,
            }),
        }),
    }),
});

export const {
    useGetFacilitiesQuery,
    useVerifyFacilityOwnerMutation,
    useCreateNewFacilityMutation,
} = facilityOwnerFacilityApiSlice;
