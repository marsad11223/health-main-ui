import { axiosBaseQuery } from '@/lib/api';
import { CreateShiftPayload, Shift } from '@/lib/constants/schema';
import { ApiResponse } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const shiftApi = createApi({
    reducerPath: 'shifts',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/facility/management/shifts' }),
    tagTypes: ['shifts'],
    endpoints: (builder) => ({
        getShifts: builder.query<
            ApiResponse<Shift[]>,
            {
                date?: string;
                page?: number;
                limit?: number;
                range?: 'week' | 'day' | 'month';
                search?: string;
            }
        >({
            query: (params) => ({ url: '/', params }),

            providesTags: [{ id: 'shifts', type: 'shifts' }],
        }),
        addShift: builder.mutation<ApiResponse<Shift>, CreateShiftPayload>({
            query: (data) => ({
                url: `/`,
                method: 'POST',
                data,
            }),

            invalidatesTags: ['shifts'],
        }),
        updateShift: builder.mutation<ApiResponse<Shift>, Shift>({
            query: (data) => ({
                url: `/${data.id}`,
                method: 'PUT',
                data,
            }),
            invalidatesTags: ['shifts'],
        }),

        deleteShift: builder.mutation<ApiResponse<Shift>, Shift>({
            query: (data) => ({
                url: `/${data.id}`,
                method: 'DELETE',
                data,
            }),
            invalidatesTags: ['shifts'],
        }),
    }),
});

export const {
    useAddShiftMutation,
    useGetShiftsQuery,
    useUpdateShiftMutation,
    useDeleteShiftMutation,
} = shiftApi;
