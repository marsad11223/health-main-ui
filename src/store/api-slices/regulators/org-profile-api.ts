import { axiosBaseQuery } from '@/lib/api';
import { OrganizationProfile } from '@/lib/constants/schema';
import { ApiResponse } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const profileApiSlice = createApi({
    reducerPath: 'profile-api',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/regulators/account' }),
    tagTypes: ['personal-bio', 'org-bio'],
    endpoints: (build) => ({
        getOrgProfile: build.query<ApiResponse<OrganizationProfile>, any>({
            query: () => ({
                url: `/org`,
                method: 'GET',
            }),
        }),
        updateOrgProfile: build.mutation<ApiResponse<OrganizationProfile>, any>(
            {
                query: (data) => ({
                    url: `/org`,
                    method: 'PUT',
                    data,
                }),
                invalidatesTags: ['org-bio'],
            },
        ),
    }),
});

export const { useGetOrgProfileQuery, useUpdateOrgProfileMutation } =
    profileApiSlice;
