import { axiosBaseQuery } from '@/lib/api';
import {
    ApiFilterQuery,
    ApiResponseWithPagination,
    ClaimsInsurance,
    PreAuthInsurance,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityOwnerHealthInsuranceApiSlice = createApi({
    reducerPath: 'healthInsuranceApiSlice',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api/facility-owner/management/health/insurance',
    }),
    tagTypes: ['healthInsurance', 'preAuthInsurance'],
    endpoints: (builder) => ({
        getPreAuthInsurances: builder.query<
            ApiResponseWithPagination<PreAuthInsurance | ClaimsInsurance>,
            {
                insuranceType: 'preAuth' | 'claims';
                page?: number;
                limit?: number;
                search?: string;
                filters?: ApiFilterQuery<PreAuthInsurance | ClaimsInsurance>;
            }
        >({
            query: (params) => ({
                url: '',
                params,
            }),
        }),
    }),
});

export const { useGetPreAuthInsurancesQuery } =
    facilityOwnerHealthInsuranceApiSlice;
