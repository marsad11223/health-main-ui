import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { ApiResponseWithPagination, UHCDevice } from '@/types/types';

export const mohDevicesApi = createApi({
    reducerPath: 'mohDevicesApi',
    baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['Devices'],
    endpoints: (builder) => ({
        getDevices: builder.query<
            ApiResponseWithPagination<UHCDevice>,
            { page: number; limit: number; status?: string }
        >({
            query: ({ page, limit, status }) => ({
                url: '/moh/programs/uhc/devices',
                method: 'GET',
                params: { page, limit, status },
            }),
            providesTags: ['Devices'],
        }),

        getDeviceDetails: builder.query<
            ApiResponseWithPagination<UHCDevice>,
            { id: string }
        >({
            query: ({ id }) => ({
                url: '/moh/programs/uhc/devices',
                method: 'GET',
                params: { id },
            }),
            providesTags: ['Devices'],
        }),

        addDevice: builder.mutation<
            { data: UHCDevice; message: string; success: boolean },
            UHCDevice
        >({
            query: (device) => ({
                url: '/moh/programs/uhc/devices',
                method: 'POST',
                body: device,
            }),
            invalidatesTags: ['Devices'],
        }),

        updateDevice: builder.mutation<
            { data: UHCDevice; message: string; success: boolean },
            UHCDevice
        >({
            query: (device) => ({
                url: '/moh/programs/uhc/devices',
                method: 'PUT',
                body: device,
            }),
            invalidatesTags: ['Devices'],
        }),

        deleteDevice: builder.mutation<
            { message: string; success: boolean },
            { id: string }
        >({
            query: ({ id }) => ({
                url: '/moh/programs/uhc/devices',
                method: 'DELETE',
                body: { id },
            }),
            invalidatesTags: ['Devices'],
        }),
    }),
});

export const {
    useGetDevicesQuery,
    useGetDeviceDetailsQuery,
    useAddDeviceMutation,
    useUpdateDeviceMutation,
    useDeleteDeviceMutation,
} = mohDevicesApi;
