import { axiosBaseQuery } from '@/lib/api';
import { ApiResponseWithPagination, FacilitySettings } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilitySettingsApiSlice = createApi({
    reducerPath: 'facilitySettingsApi',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api/facility/settings',
    }),
    tagTypes: ['settings'],
    endpoints: (build) => ({
        getActivity: build.query<
            ApiResponseWithPagination<FacilitySettings>,
            { id?: string; page: number; limit: number; search?: string }
        >({
            query: (data) => ({
                url: '/activity',
                params: {
                    id: data.id,
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                },
            }),
        }),
    }),
});

export const { useGetActivityQuery } = facilitySettingsApiSlice;
