import { CHP } from '@/components/features/facility/health/chp/chp-schemas';
import { axiosBaseQuery } from '@/lib/api';
import {
    ApiFilterQuery,
    ApiResponse,
    ApiResponseWithPagination,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityOwnerChpApiSlice = createApi({
    reducerPath: 'facilityOwnerChpApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/' }),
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
                url: `api/facility/management/chp`,
                params,
            }),
            providesTags: [{ id: 'chp', type: 'chp' }],
        }),
        createNewCHPs: builder.mutation<
            ApiResponse<CHP>,
            CHP // TODO: check agina
        >({
            query: (data) => ({
                url: `api/facility/management/chp`,
                method: 'POST',
                data,
            }),
        }),

        createNewBank: builder.mutation<
            ApiResponse<CHP>,
            CHP // TODO: check agina
        >({
            query: (data) => ({
                url: `api/facility/management/chp/banks`,
                method: 'POST',
                data,
            }),
        }),

        updateBank: builder.mutation<
            ApiResponse<CHP>,
            CHP // TODO: check agina
        >({
            query: (data) => ({
                url: `api/facility/management/chp/banks`,
                method: 'PUT',
                data,
            }),
        }),

        deleteBank: builder.mutation<ApiResponse<string>, string>({
            query: (data) => ({
                url: `api/facility/management/chp/banks`,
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
} = facilityOwnerChpApiSlice;
