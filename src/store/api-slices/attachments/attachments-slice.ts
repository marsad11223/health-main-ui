import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const attachmentsApiSlice = createApi({
    reducerPath: 'attachmentsApi',
    baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
    tagTypes: [],
    endpoints: (builder) => ({
        uploadAttachments: builder.mutation<
            { status: string; message: string; data: any },
            FormData
        >({
            query: (formData) => ({
                url: '/attachments',
                method: 'POST',
                body: formData,
            }),
        }),
    }),
});

export const { useUploadAttachmentsMutation } = attachmentsApiSlice;
