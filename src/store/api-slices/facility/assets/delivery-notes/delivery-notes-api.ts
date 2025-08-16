import {
    ApiResponse,
    ApiResponseWithPagination,
    DeliveryNote,
    ApiFilterQuery,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/api';

export const facilityDeliveryNotesApiSlice = createApi({
    reducerPath: 'facilityDeliveryNotesApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['deliveryNote'],
    endpoints: (build) => ({
        verifyDeliveryNote: build.mutation<
            ApiResponse<DeliveryNote>,
            { DeliveryNote: Omit<DeliveryNote, 'id'> }
        >({
            query: (data: { DeliveryNote: Omit<DeliveryNote, 'id'> }) => ({
                url: `/facility/management/assets/delivery-notes/verify`,
                method: 'POST',
                data,
            }),
        }),

        createDeliveryNote: build.mutation<
            ApiResponse<DeliveryNote>,
            DeliveryNote
        >({
            query: (data: DeliveryNote) => ({
                url: `/facility/management/assets/delivery-notes`,
                method: 'POST',
                data,
            }),
        }),

        getDeliveryNotes: build.query<
            ApiResponseWithPagination<DeliveryNote>,
            {
                page: number;
                limit: number;
                search?: string;
                filters?: ApiFilterQuery<DeliveryNote>;
            }
        >({
            query: (data: {
                page: number;
                limit: number;
                search?: string;
                filters?: ApiFilterQuery<DeliveryNote>;
            }) => ({
                url: `/facility/management/assets/delivery-notes`,
                params: {
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                    filters: data.filters,
                },
            }),
        }),

        updateDeliveryNote: build.mutation<
            ApiResponse<DeliveryNote>,
            DeliveryNote
        >({
            query: (data: DeliveryNote) => ({
                url: `/facility/management/assets/delivery-notes`,
                method: 'PUT',
                data,
            }),
        }),

        deleteDeliveryNote: build.mutation<ApiResponse, { id: string }>({
            query: (data: { id: string }) => ({
                url: `/facility/management/assets/delivery-notes`,
                method: 'DELETE',
                data,
            }),
        }),
    }),
});

export const {
    useCreateDeliveryNoteMutation,
    useGetDeliveryNotesQuery,
    useVerifyDeliveryNoteMutation,
    useDeleteDeliveryNoteMutation,
    useUpdateDeliveryNoteMutation,
} = facilityDeliveryNotesApiSlice;
