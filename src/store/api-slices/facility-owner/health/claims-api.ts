import { ApiResponseWithPagination, ClaimDetails } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/api';

export const facilityOwnersClaimApiSlice = createApi({
    reducerPath: 'facilityOwnersClaimApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['employee'],
    endpoints: (build) => ({
        getFacilityOwnersClaimDetails: build.query<
            ApiResponseWithPagination<ClaimDetails>,
            { idNumber: string }
        >({
            query: (data) => ({
                url: `/facility-owner/management/financial/claims`,
                method: 'GET',
                params: {
                    idNumber: data.idNumber,
                },
            }),
        }),
    }),
});

export const { useGetFacilityOwnersClaimDetailsQuery } =
    facilityOwnersClaimApiSlice;
