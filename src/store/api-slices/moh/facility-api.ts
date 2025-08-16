import { axiosBaseQuery } from '@/lib/api';
import { createApi } from '@reduxjs/toolkit/query/react';

export const mohfacilityApiSlice = createApi({
    reducerPath: 'mohfacilityApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['roles'],
    endpoints: (build) => ({
        getFacilityData: build.query({
            query: (data) => ({
                url: `/moh/facility/`,
                params: {
                    currentTab: data.currentTab,
                    page: data.page,
                    limit: data.limit,
                },
            }),
        }),
    }),
});

export const { useGetFacilityDataQuery } = mohfacilityApiSlice;
