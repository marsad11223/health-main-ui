import {
    ApiResponse,
    ApiResponseWithPagination,
    Supplier,
    SupplierDetails,
    ApiFilterQuery,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/api';

export const facilityOwnerSuppliersApiSlice = createApi({
    reducerPath: 'facilityOwnerSuppliersApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['supplier'],
    endpoints: (build) => ({
        verifySupplier: build.mutation<
            ApiResponse<SupplierDetails>,
            { Supplier: Omit<SupplierDetails, 'id'> }
        >({
            query: (data) => ({
                url: `/facility-owner/management/assets/suppliers/verify`,
                method: 'POST',
                data,
            }),
        }),

        createSupplier: build.mutation<
            ApiResponse<SupplierDetails>,
            SupplierDetails
        >({
            query: (data) => ({
                url: `/facility-owner/management/assets/suppliers`,
                method: 'POST',
                data,
            }),
        }),

        getSuppliers: build.query<
            ApiResponseWithPagination<Supplier>,
            {
                page: number;
                limit: number;
                search?: string;
                filters?: ApiFilterQuery<Supplier>;
            }
        >({
            query: (data) => ({
                url: `/facility-owner/management/assets/suppliers`,
                params: {
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                    filters: data.filters,
                },
            }),
        }),

        getSupplierDetails: build.query<
            ApiResponseWithPagination<SupplierDetails>,
            { id: string }
        >({
            query: (data) => ({
                url: `/facility-owner/management/assets/suppliers`,
                method: 'GET',
                params: {
                    id: data.id,
                },
            }),
        }),

        updateSupplier: build.mutation<
            ApiResponse<SupplierDetails>,
            SupplierDetails
        >({
            query: (data) => ({
                url: `/facility-owner/management/assets/suppliers`,
                method: 'PUT',
                data,
            }),
        }),

        deleteSupplier: build.mutation<ApiResponse, { id: string }>({
            query: (data) => ({
                url: `/facility-owner/management/assets/suppliers`,
                method: 'DELETE',
                data,
            }),
        }),
    }),
});

export const {
    useCreateSupplierMutation,
    useGetSuppliersQuery,
    useGetSupplierDetailsQuery,
    useVerifySupplierMutation,
    useDeleteSupplierMutation,
    useUpdateSupplierMutation,
} = facilityOwnerSuppliersApiSlice;
