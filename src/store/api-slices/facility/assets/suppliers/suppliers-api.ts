import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Supplier, SupplierDetails } from '@/types/types';

export const facilitySuppliersApi = createApi({
    reducerPath: 'facilitySuppliersApi',
    baseQuery: fetchBaseQuery({
        baseUrl: '/api/facility/management/assets/suppliers',
    }),
    tagTypes: ['Suppliers'],
    endpoints: (builder) => ({
        getSuppliers: builder.query<
            { data: Supplier[]; totalPages: number },
            {
                page: number;
                limit: number;
                search?: string;
                filters?: Record<string, string[]>;
            }
        >({
            query: ({ page, limit, search, filters }) => {
                const params = new URLSearchParams();
                params.append('page', page.toString());
                params.append('limit', limit.toString());
                if (search) params.append('search', search);
                if (filters) {
                    Object.entries(filters).forEach(([key, values]) => {
                        values.forEach((value) =>
                            params.append(`filters[${key}]`, value),
                        );
                    });
                }
                return `?${params.toString()}`;
            },
            providesTags: ['Suppliers'],
        }),
        getSupplierDetails: builder.query<{ data: SupplierDetails }, string>({
            query: (id) => `?id=${id}`,
            providesTags: (_, __, id) => [{ type: 'Suppliers', id }],
        }),
        createSupplier: builder.mutation<{ id: string }, Partial<Supplier>>({
            query: (supplier) => ({
                url: '',
                method: 'POST',
                body: supplier,
            }),
            invalidatesTags: ['Suppliers'],
        }),
        updateSupplier: builder.mutation<{ id: string }, Partial<Supplier>>({
            query: (supplier) => ({
                url: '',
                method: 'PUT',
                body: supplier,
            }),
            invalidatesTags: (_, __, { id }) => [{ type: 'Suppliers', id }],
        }),
        deleteSupplier: builder.mutation<{ id: string }, string>({
            query: (id) => ({
                url: '',
                method: 'DELETE',
                body: { id },
            }),
            invalidatesTags: ['Suppliers'],
        }),
    }),
});

export const {
    useGetSuppliersQuery,
    useGetSupplierDetailsQuery,
    useCreateSupplierMutation,
    useUpdateSupplierMutation,
    useDeleteSupplierMutation,
} = facilitySuppliersApi;
