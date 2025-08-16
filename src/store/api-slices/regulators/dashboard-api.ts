import { axiosBaseQuery } from '@/lib/api';
import { createApi } from '@reduxjs/toolkit/query/react';

type RegulatorsDashboard = {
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
    regulatorId: string;
    message: string;
};

export const regulatorsDashboardApiSlice = createApi({
    reducerPath: 'regulatorsDashboardApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/regulators/dashboard' }),
    tagTypes: ['regulatorsDashboard'],
    endpoints: (build) => ({
        getRegulatorsDashboard: build.query<
            RegulatorsDashboard,
            { regulatorId: string }
        >({
            query: (data) => ({
                url: '',
                params: { regulatorId: data.regulatorId },
            }),
        }),
    }),
});

export const { useGetRegulatorsDashboardQuery } = regulatorsDashboardApiSlice;
