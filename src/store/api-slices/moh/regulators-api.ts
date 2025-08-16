import { axiosBaseQuery } from '@/lib/api';
import { MohRegulatorFormValues } from '@/lib/constants/schema';
import { ApiFacilityOwnerResponse, ApiResponse } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

interface GetMohRegulatorsParams {
    page?: number;
    limit?: number;
    id?: string | null;
    search?: string;
    tab?: string;
}

interface CreateRegulatorProfileParams {
    data: any;
}

export const mohRegulatorSliceApi = createApi({
    reducerPath: 'mohRegulatorSliceApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/moh/regulators' }),
    tagTypes: ['mohRegulator'],
    endpoints: (build) => ({
        getMohRegulatorDetails: build.query<
            ApiFacilityOwnerResponse,
            GetMohRegulatorsParams
        >({
            query: (data) => ({
                url: `/`,
                params: {
                    id: data.id,
                    page: data.page || 1,
                    limit: data.limit,
                    search: data.search,
                    currentTab: data.tab,
                },
            }),
        }),

        createRegulatorProfile: build.mutation<
            ApiResponse<MohRegulatorFormValues>,
            CreateRegulatorProfileParams
        >({
            query: (data) => ({
                url: `/`,
                method: 'POST',
                data,
            }),
        }),

        deleteMohRegulator: build.mutation<ApiResponse, { id: string }>({
            query: (data) => ({
                url: `/`,
                method: 'DELETE',
                params: { id: data.id },
            }),
        }),
    }),
});

export const {
    useGetMohRegulatorDetailsQuery,
    useCreateRegulatorProfileMutation,
    useDeleteMohRegulatorMutation,
} = mohRegulatorSliceApi;
