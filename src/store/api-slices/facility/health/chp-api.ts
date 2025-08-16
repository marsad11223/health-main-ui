import { CHP } from '@/components/features/facility/health/chp/chp-schemas';
import { axiosBaseQuery } from '@/lib/api';
import {
    ApiFilterQuery,
    ApiResponse,
    ApiResponseWithPagination,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const chpApiSlice = createApi({
    reducerPath: 'chpApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/facility/management/chp' }),
    tagTypes: ['chp'],
    endpoints: (builder) => ({
        getCHPs: builder.query<
            ApiResponseWithPagination<CHP>,
            {
                id?: string;
                page?: number;
                limit?: number;
                search?: string;
                filters?: ApiFilterQuery<CHP>;
            }
        >({
            query: (params) => ({
                url: '',
                params,
                method: 'GET',
            }),
            providesTags: [{ id: 'chp', type: 'chp' }],
        }),
        createNewCHPs: builder.mutation<
            ApiResponse<CHP>,
            CHP // TODO: check agina
        >({
            query: (data) => ({
                url: '',
                method: 'POST',
                data,
            }),
        }),

        createNewBank: builder.mutation<
            ApiResponse<CHP>,
            CHP // TODO: check agina
        >({
            query: (data) => ({
                url: '/banks',
                method: 'POST',
                data,
            }),
        }),

        updateBank: builder.mutation<
            ApiResponse<CHP>,
            CHP // TODO: check agina
        >({
            query: (data) => ({
                url: '/banks',
                method: 'PUT',
                data,
            }),
        }),

        deleteBank: builder.mutation<ApiResponse<string>, string>({
            query: (data) => ({
                url: '/banks',
                method: 'DELETE',
                data,
            }),
        }),
    }),
});

export const {
    useGetCHPsQuery,
    useCreateNewBankMutation,
    useDeleteBankMutation,
    useUpdateBankMutation,
    useCreateNewCHPsMutation,
} = chpApiSlice;
