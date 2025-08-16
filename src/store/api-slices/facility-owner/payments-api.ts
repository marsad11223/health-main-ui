import { ApiResponseWithPagination, PaymentDetails } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/api';

export const facilityOwnersPaymentsApiSlice = createApi({
    reducerPath: 'facilityPaymensClaimApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['payment'],
    endpoints: (build) => ({
        getFacilityOwnersPaymentsDetails: build.query<
            ApiResponseWithPagination<PaymentDetails>,
            { idNumber: string }
        >({
            query: (data) => ({
                url: `/facility-owner/management/financial/payments`,
                method: 'GET',
                params: {
                    idNumber: data.idNumber,
                },
            }),
        }),
    }),
});

export const { useGetFacilityOwnersPaymentsDetailsQuery } =
    facilityOwnersPaymentsApiSlice;
