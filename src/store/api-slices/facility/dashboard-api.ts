import { axiosBaseQuery } from '@/lib/api';
import { createApi } from '@reduxjs/toolkit/query/react';

type FacilityDashboard = {
    data: {
        stats: {
            totalEmployees: number;
            pendingEmployeeApprovals: number;
            totalLeases: number;
            expiringLeases: number;
        };
        notifications: {
            id: string;
            title: string;
            description: string;
            createdAt: string;
        }[];
        newsUpdates: {
            id: string;
            title: string;
            description: string;
            image: string;
            createdAt: string;
        }[];
    };
    facilityId: string;
    message: string;
};

export const facilityDashboardApiSlice = createApi({
    reducerPath: 'facilityDashboardApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['facilityDashboard'],
    endpoints: (build) => ({
        getFacilityDashboard: build.query<
            FacilityDashboard,
            { facilityId: string }
        >({
            query: (data) => ({
                url: `/facility/dashboard`,
                params: { facilityId: data.facilityId },
            }),
        }),
    }),
});

export const { useGetFacilityDashboardQuery } = facilityDashboardApiSlice;
