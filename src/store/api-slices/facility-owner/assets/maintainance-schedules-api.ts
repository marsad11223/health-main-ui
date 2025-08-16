import { axiosBaseQuery } from '@/lib/api';
import {
    ApiResponse,
    ApiResponseWithPagination,
    MaintenanceSchedule,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

interface GetMaintenanceSchedulesParams {
    page: number;
    limit: number;
    search?: string;
}

export const maintenanceSchedulesApiSlice = createApi({
    reducerPath: 'maintenanceSchedulesApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['maintenanceSchedules'],
    keepUnusedDataFor: 60 * 60 * 24,
    endpoints: (build) => ({
        getMaintenanceSchedules: build.query<
            ApiResponseWithPagination<MaintenanceSchedule>,
            GetMaintenanceSchedulesParams
        >({
            query: (data) => ({
                url: `/facility-owner/management/assets/maintenance-schedules/`,
                params: {
                    page: data.page || 1,
                    limit: data.limit,
                    search: data.search,
                },
            }),
            providesTags: ['maintenanceSchedules'],
        }),
        addMaintenanceSchedule: build.mutation<
            ApiResponse<any>,
            MaintenanceSchedule
        >({
            query: (data) => ({
                url: `/facility-owner/management/assets/maintenance-schedules`,
                method: 'POST',
                data,
            }),
            invalidatesTags: ['maintenanceSchedules'],
        }),
        updateMaintenanceSchedule: build.mutation<
            ApiResponse<any>,
            MaintenanceSchedule
        >({
            query: (data) => ({
                url: `/facility-owner/management/assets/maintenance-schedules`,
                method: 'PUT',
                data,
            }),
            invalidatesTags: ['maintenanceSchedules'],
        }),
        deleteMaintenanceSchedule: build.mutation<MaintenanceSchedule, string>({
            query: (id) => ({
                url: `/facility-owner/management/assets/maintenance-schedules?id=${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['maintenanceSchedules'],
        }),
    }),
});

export const {
    useGetMaintenanceSchedulesQuery,
    useAddMaintenanceScheduleMutation,
    useUpdateMaintenanceScheduleMutation,
    useDeleteMaintenanceScheduleMutation,
} = maintenanceSchedulesApiSlice;
