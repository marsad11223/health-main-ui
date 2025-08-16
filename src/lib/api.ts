import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { BaseQueryFn } from '@reduxjs/toolkit/query';
/**
 * Axios Base Query to use with Redux Toolkit Query
 * */

export const axiosBaseQuery =
    (
        { baseUrl }: { baseUrl: string } = { baseUrl: '' },
    ): BaseQueryFn<
        {
            url: string;
            method?: AxiosRequestConfig['method'];
            data?: AxiosRequestConfig['data'];
            params?: AxiosRequestConfig['params'];
            headers?: AxiosRequestConfig['headers'];
        },
        unknown,
        unknown
    > =>
    async ({ url, method, data, params, headers }) => {
        try {
            const csrfResponse = await axios.get('/api/auth/csrf');
            const csrfToken = csrfResponse.data?.csrfToken;
            const defaultHeaders: AxiosRequestConfig = {
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-Token': csrfToken, // Include CSRF token in headers
                },
            };

            const mergedHeaders: AxiosRequestConfig = {
                ...defaultHeaders,
                ...headers,
            };

            const result = await axios({
                url: baseUrl + url,
                method,
                data,
                params,
                headers: mergedHeaders.headers,
            });
            return { data: result.data };
        } catch (axiosError) {
            const err = axiosError as AxiosError;
            return {
                error: {
                    status: err.response?.status,
                    data: err.response?.data || err.message,
                },
            };
        }
    };

export const getUserBioData = async () => {
    // Simulated API response with dummy data
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                name: 'John Doe',
                email: 'johndoe@gmail.com',
                phoneNumber: '+254712345678',
                designation: 'Regulatory Body Super Admin',
            });
        }, 1000); // Simulate network latency
    });
};
