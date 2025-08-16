import { axiosBaseQuery } from '@/lib/api';
import { Shift } from '@/lib/constants/schema';
import { ApiResponse } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const shiftRequestApi = createApi({
    reducerPath: 'shiftsRequestApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/professionals/shift' }),
    tagTypes: ['shifts'],
    endpoints: (builder) => ({
        makeRequest: builder.mutation<ApiResponse<Shift[]>, any>({
            query: (data) => ({ url: '/', data, method: 'POST' }),
        }),
    }),
});

export const { useMakeRequestMutation } = shiftRequestApi;
