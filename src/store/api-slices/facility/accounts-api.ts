import {
    ApiResponse,
    ApiResponseWithPagination,
    FacilityAccounts,
    FacilityAccountDetails,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/api';

export const accountsApiSlice = createApi({
    reducerPath: 'facilityAccountApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['accounts'],
    endpoints: (build) => ({
        createAccount: build.mutation<
            ApiResponse<FacilityAccounts>,
            { Account: Omit<FacilityAccountDetails, 'Account'> }
        >({
            query: (data) => ({
                url: `/facility/management/accounts`,
                method: 'POST',
                data,
            }),
        }),
        getAccountsList: build.query<
            ApiResponseWithPagination<FacilityAccounts>,
            { page: number; limit: number }
        >({
            query: (data) => ({
                url: `/facility/management/accounts`,
                params: {
                    page: data.page,
                    limit: data.limit,
                },
            }),
        }),
        getAccountDetails: build.query<
            ApiResponseWithPagination<FacilityAccounts>,
            { accountNumber: string }
        >({
            query: (data) => ({
                url: `/facility/management/accounts`,
                method: 'GET',
                params: {
                    accountNumber: data.accountNumber,
                },
            }),
        }),
        updateAccounts: build.mutation<
            ApiResponse<FacilityAccountDetails>,
            { Account: FacilityAccountDetails }
        >({
            query: (data) => ({
                url: `/facility/management/accounts`,
                method: 'PUT',
                data,
            }),
        }),
        deleteAccounts: build.mutation<ApiResponse, { idNumber: string }>({
            query: (data) => ({
                url: `/facility/management/accounts`,
                method: 'DELETE',
                data,
            }),
        }),
    }),
});

export const {
    useGetAccountsListQuery,
    useGetAccountDetailsQuery,
    useCreateAccountMutation,
    useDeleteAccountsMutation,
    useUpdateAccountsMutation,
} = accountsApiSlice;
