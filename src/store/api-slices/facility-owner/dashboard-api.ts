import { axiosBaseQuery } from '@/lib/api';
import { createApi } from '@reduxjs/toolkit/query/react';

type FacilityOwnerDashboard = {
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

export const facilityOwnerDashboardApiSlice = createApi({
    reducerPath: 'facilityOwnerDashboardApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/facility-owner' }),
    tagTypes: ['facilityOwnerDashboard'],
    endpoints: (build) => ({
        getFacilityOwnerDashboard: build.query<
            FacilityOwnerDashboard,
            { facilityId: string }
        >({
            query: (data) => ({
                url: `/dashboard`,
                params: { facilityId: data.facilityId },
            }),
        }),
    }),
});

export const { useGetFacilityOwnerDashboardQuery } =
    facilityOwnerDashboardApiSlice;
