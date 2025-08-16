import {
    OrgBio,
    OrgBioPayload,
    PersonalBio,
    PersonalBioPayload,
} from '@/components/features/dashboard/regulators/organization/organization-schemas';
import { axiosBaseQuery } from '@/lib/api';
import { ApiResponse } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const bioApiSlice = createApi({
    reducerPath: 'bio-api',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/regulators/bio' }),
    tagTypes: ['personal-bio', 'org-bio'],
    endpoints: (build) => ({
        getPersonalBio: build.query<ApiResponse<PersonalBio>, any>({
            query: () => ({
                url: `/personal`,
                method: 'GET',
            }),
            providesTags: ['personal-bio'],
        }),
        updatePersonalBio: build.mutation<
            ApiResponse<PersonalBio>,
            PersonalBioPayload
        >({
            query: (data) => ({
                url: `/personal`,
                method: 'PUT',
                data,
            }),
            invalidatesTags: ['personal-bio'],
        }),
        getOrgBio: build.query<ApiResponse<OrgBio>, any>({
            query: () => ({
                url: `/org`,
                method: 'GET',
            }),
            providesTags: ['org-bio'],
        }),
        updateOrgBio: build.mutation<ApiResponse<OrgBio>, OrgBioPayload>({
            query: (data) => ({
                url: `/org`,
                method: 'PUT',
                data,
            }),
            invalidatesTags: ['org-bio'],
        }),
    }),
});

export const {
    useGetPersonalBioQuery,
    useUpdatePersonalBioMutation,
    useGetOrgBioQuery,
    useUpdateOrgBioMutation,
} = bioApiSlice;
