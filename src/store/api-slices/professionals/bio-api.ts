import { axiosBaseQuery } from '@/lib/api';
import { ProfessionalBioFormValues } from '@/lib/constants/schema';
import { ApiResponse } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const professionalsBioApiSlice = createApi({
    reducerPath: 'professionals-bio-api',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/professionals/bio' }),
    tagTypes: ['Bio'],
    endpoints: (build) => ({
        getProfPersonalBio: build.query<
            ApiResponse<ProfessionalBioFormValues>,
            any
        >({
            query: () => ({
                url: `/`,
                method: 'GET',
            }),
        }),
        updateProfPersonalBio: build.mutation<
            ApiResponse<ProfessionalBioFormValues>,
            ProfessionalBioFormValues
        >({
            query: (data) => ({
                url: `/`,
                method: 'PUT',
                data,
            }),
        }),
    }),
});

export const { useGetProfPersonalBioQuery, useUpdateProfPersonalBioMutation } =
    professionalsBioApiSlice;
