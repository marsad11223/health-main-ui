import { axiosBaseQuery } from '@/lib/api';
import { ApiResponse } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

type RequisitionCreateRequest = {
    county: string;
    subcounty: string;
    date_of_requisition: string;
    requisition_number: string;
    health_facility: string;
    requested_by: string;
    device_type: string;
    total_health_care_workers: number;
    total_support_staff: number;
    total_service_points: number;
    service_point_breakdown: Array<{
        service_point: string;
        quantity_required: number;
    }>;
    total_quantity: number;
    justification: string;
};

export const FacilityRequisitionApi = createApi({
    reducerPath: 'requisitions',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api/facility/management/facility-requisitions',
    }),
    tagTypes: ['requisitions', 'device-names', 'facility-names'],
    endpoints: (builder) => ({
        getRequisitions: builder.query<
            ApiResponse<any>,
            {
                id?: string;
                workflow_state?: string;
                device_type?: string;
                county?: string;
                subcounty?: string;
                facility?: string;
                search?: string;
                from_date?: string;
                to_date?: string;
                status?: string;
                page?: string;
                limit?: string;
            }
        >({
            query: (params) => ({
                url: '/',
                params,
            }),
        }),

        createRequisitions: builder.mutation<
            ApiResponse<any>,
            RequisitionCreateRequest
        >({
            query: (data) => ({
                url: `/`,
                method: 'POST',
                data,
            }),

            invalidatesTags: ['requisitions'],
        }),

        getDeviceNames: builder.query<
            ApiResponse<{
                status: string;
                data: string[];
            }>,
            void
        >({
            query: () => ({
                url: '/device-names',
            }),
            providesTags: ['device-names'],
        }),

        updateWorkflowStatus: builder.mutation<
            ApiResponse<any>,
            {
                request_id?: string | string[];
                action?: 'approve' | 'decline';
                search?: string;
                county?: string;
                subcounty?: string;
                facility?: string;
                status?: string;
                workflow_state?: string;
                from_date?: string;
                to_date?: string;
                page?: string;
                limit?: string;
            }
        >({
            query: (data) => ({
                url: '/workflow-status',
                method: 'PUT',
                data,
            }),
            // invalidatesTags: ['requisitions'],
        }),

        getFilterItemsNames: builder.query<ApiResponse<string[]>, void>({
            query: () => ({
                url: '/filter-itemName',
            }),
            providesTags: ['device-names'],
        }),
        getFilterFacilityNames: builder.query<ApiResponse<any[]>, void>({
            query: () => ({
                url: '/facility-name',
            }),
            providesTags: ['facility-names'],
        }),
    }),
});

export const {
    useGetRequisitionsQuery,
    useCreateRequisitionsMutation,
    useGetDeviceNamesQuery,
    useUpdateWorkflowStatusMutation,
    useGetFilterItemsNamesQuery,
    useGetFilterFacilityNamesQuery,
} = FacilityRequisitionApi;
