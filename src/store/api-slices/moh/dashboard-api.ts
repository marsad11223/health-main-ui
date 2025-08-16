import { axiosBaseQuery } from '@/lib/api';
import { createApi } from '@reduxjs/toolkit/query/react';

// TODO: Update the type definition
type MohDashboard = {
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
    mohId: string;
    message: string;
};

export const mohDashboardApiSlice = createApi({
    reducerPath: 'mohDashboardApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/moh/dashboard' }),
    tagTypes: ['mohDashboard'],
    endpoints: (build) => ({
        getMohDashboard: build.query<MohDashboard, { mohId: string }>({
            query: (data) => ({
                url: '',
                params: { mohId: data.mohId },
            }),
        }),
    }),
});

export const { useGetMohDashboardQuery } = mohDashboardApiSlice;
