import { axiosBaseQuery } from '@/lib/api';
import { ApiResponse, ProfileType } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const professionalsProfileApiSlice = createApi({
    reducerPath: 'professionals-profile-api',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/professionals' }),
    tagTypes: ['Bio'],
    endpoints: (build) => ({
        getEmployeeProfileData: build.query<ApiResponse<ProfileType>, any>({
            query: (data) => ({
                url: `/profile`,
                method: 'GET',
                params: {
                    id: data.id,
                },
            }),
        }),
    }),
});

export const { useGetEmployeeProfileDataQuery } = professionalsProfileApiSlice;
