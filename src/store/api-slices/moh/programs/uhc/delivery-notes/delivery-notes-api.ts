import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import {
    ApiResponseWithPagination,
    ApiResponseWithPaginationForMOH,
    DeliveryNote,
    PurchaseOrder,
    DeliveryNoteDetails,
} from '@/types/types';

// New type for the delivery note creation payload
export interface CreateDeliveryNotePayload {
    po_id: string;
    is_draft: number;
    items: Array<{
        item_code: string;
        serial: string;
        serial2: string;
        sim_serial: string;
        device_type: string;
        part: string;
        note: string;
    }>;
}

// New type for the purchase order acknowledgment payload
export interface AcknowledgePurchaseOrderPayload {
    po_id: string;
    estimated_delivery_date: string;
    notes: string;
}

// New type for the delivery note update payload
export interface UpdateDeliveryNotePayload {
    dn_id: string;
    is_draft: number;
    items: Array<{
        item_code: string;
        serial: string;
        serial2: string;
        sim_serial: string;
        device_type: string;
        part: string;
        note: string;
    }>;
}

export const mohDeliveryNotesApi = createApi({
    reducerPath: 'mohDeliveryNotesApi',
    baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['DeliveryNotes'],
    endpoints: (builder) => ({
        getDeliveryNotes: builder.query<
            ApiResponseWithPagination<DeliveryNote>,
            { page: number; limit: number; filter?: string; search?: string }
        >({
            query: ({ page, limit, filter, search }) => ({
                url: '/moh/programs/uhc/delivery-notes',
                method: 'GET',
                params: { page, limit, filter, search },
            }),
        }),
        getPurchaseOrder: builder.query<
            ApiResponseWithPaginationForMOH<PurchaseOrder>,
            {
                page?: number;
                limit?: number;
                status?: string;
                supplier?: string;
                search?: string;
                id?: string | null;
            }
        >({
            query: (params) => ({
                url: '/moh/programs/uhc/purchase-order',
                method: 'GET',
                params,
            }),
        }),

        getDeliveryNoteDetails: builder.query<
            ApiResponseWithPagination<DeliveryNoteDetails>,
            { id: string }
        >({
            query: ({ id }) => ({
                url: '/moh/programs/uhc/delivery-notes',
                method: 'GET',
                params: { id },
            }),
        }),

        // New mutation for creating delivery notes
        createDeliveryNote: builder.mutation<
            { status: string; message: string; data: any; status_code: number },
            CreateDeliveryNotePayload
        >({
            query: (payload) => ({
                url: '/moh/programs/uhc/delivery-notes',
                method: 'POST',
                body: payload,
            }),
            invalidatesTags: ['DeliveryNotes'],
        }),

        genratePurchaseOrder: builder.mutation<
            {
                request_id: [];
                date: string;
                required_by: string;
                vendor: string;
            },
            any
        >({
            query: (payload) => ({
                url: '/moh/programs/uhc/purchase-order/generate',
                method: 'POST',
                body: payload,
            }),
            invalidatesTags: ['DeliveryNotes'],
        }),

        // New mutation for acknowledging purchase orders
        acknowledgePurchaseOrder: builder.mutation<
            { status: string; message: string; data: any; status_code: number },
            AcknowledgePurchaseOrderPayload
        >({
            query: (payload) => ({
                url: '/moh/programs/uhc/purchase-order/acknowledge',
                method: 'PUT',
                body: payload,
            }),
            invalidatesTags: ['DeliveryNotes'],
        }),

        // New query for fetching single delivery note details
        getSingleDeliveryNote: builder.query<
            { status: string; message: string; data: any; status_code: number },
            { note_id: string }
        >({
            query: ({ note_id }) => ({
                url: '/moh/programs/uhc/delivery-notes/single',
                method: 'GET',
                params: { note_id },
            }),
        }),

        // New mutation for updating delivery notes
        updateDeliveryNote: builder.mutation<
            { status: string; message: string; data: any; status_code: number },
            UpdateDeliveryNotePayload
        >({
            query: (payload) => ({
                url: '/moh/programs/uhc/delivery-notes/update',
                method: 'PUT',
                body: payload,
            }),
            invalidatesTags: ['DeliveryNotes'],
        }),
    }),
});

// Re-export the hooks from the shared API
export const {
    useGetDeliveryNotesQuery,
    useGetDeliveryNoteDetailsQuery,
    useGetPurchaseOrderQuery,
    useCreateDeliveryNoteMutation,
    useAcknowledgePurchaseOrderMutation,
    useGetSingleDeliveryNoteQuery,
    useUpdateDeliveryNoteMutation,
    useGenratePurchaseOrderMutation,
} = mohDeliveryNotesApi;
