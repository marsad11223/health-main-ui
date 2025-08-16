import {
    ApiResponseWithPagination,
    FacilityEmployee,
    ApiFilterQuery,
    ApiResponse,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/api';
import { EmployeeDetailsSchema } from '@/lib/constants/schema';

export const mohProfessionalApiSlice = createApi({
    reducerPath: 'professionalEmployeeApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['professional'],
    endpoints: (build) => ({
        getProfessionals: build.query<
            ApiResponseWithPagination<FacilityEmployee>,
            {
                page: number;
                limit: number;
                search?: string;
                filters?: ApiFilterQuery<FacilityEmployee>;
            }
        >({
            query: (data) => ({
                url: `/moh/professionals/`,
                params: {
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                    filters: data.filters,
                },
            }),
        }),
        getProfessionalDetails: build.query<
            ApiResponse<EmployeeDetailsSchema>,
            { idNumber: string }
        >({
            query: (data) => ({
                url: `/moh/professionals/`,
                method: 'GET',
                params: {
                    idNumber: data.idNumber,
                },
            }),
        }),
    }),
});

export const { useGetProfessionalsQuery, useGetProfessionalDetailsQuery } =
    mohProfessionalApiSlice;
