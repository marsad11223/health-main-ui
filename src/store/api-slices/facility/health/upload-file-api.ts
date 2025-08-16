import { axiosBaseQuery } from '@/lib/api';
import { createApi } from '@reduxjs/toolkit/query/react';

export const fileUploadApiSlice = createApi({
    reducerPath: 'fileUploadApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['uploads'],
    endpoints: (build) => ({
        uploadFiles: build.mutation({
            query: (formData: any) => ({
                url: `/facility/management/upload`,
                method: 'POST',
                data: formData,
                headers: { 'Content-Type': 'multipart/form-data' }, // Ensuring it's multipart/form-data
            }),
        }),
    }),
});

export const { useUploadFilesMutation } = fileUploadApiSlice;
