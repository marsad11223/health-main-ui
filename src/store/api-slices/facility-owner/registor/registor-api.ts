import { axiosBaseQuery } from '@/lib/api';
import { IdVarificationSchema } from '@/lib/constants/schema';
import { ApiResponseWithStatus } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

interface IdVerificationFormProps {
    email: string;
    phone: string;
    identification_type: string;
}

export const facilityOwnerRegsitorApiSlice = createApi({
    reducerPath: 'facilityOwnerRegistorApi',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api/facility-owner/registor',
    }),
    tagTypes: ['registor'],
    endpoints: (build) => ({
        verifyId: build.mutation<
            ApiResponseWithStatus<IdVerificationFormProps>,
            IdVarificationSchema
        >({
            query: (data) => ({
                url: '/verify-id',
                method: 'POST',
                data,
            }),
        }),
    }),
});

export const { useVerifyIdMutation } = facilityOwnerRegsitorApiSlice;
