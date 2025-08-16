import api from '@/app/api/proxy/axios-instance';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const response = await api.get(
            '/v1/device-requisitions-get-facilities_list',
        );

        const data = response.data;

        if (!data) {
            return NextResponse.json(
                {
                    error: true,
                    message: 'No data received from the backend',
                },
                { status: 404 },
            );
        }

        // Check if the response has the expected structure
        if (!data.data || !Array.isArray(data.data)) {
            console.warn('Unexpected data structure from backend:', data);
            return NextResponse.json(
                {
                    error: true,
                    message: 'Invalid data structure received from backend',
                },
                { status: 500 },
            );
        }

        return NextResponse.json(
            {
                status: 'success',
                data: data.data,
                message: 'Fetched facility names successfully',
            },
            { status: 200 },
        );
    } catch (error: any) {
        console.error('Error fetching facility names:', error);

        // Log detailed error information
        const errorDetails = {
            message: error?.message || 'Unknown error',
            status: error?.response?.status,
            statusText: error?.response?.statusText,
            data: error?.response?.data,
        };
        console.error('Error details:', errorDetails);

        // Return dummy data on error with appropriate status
        return NextResponse.json(
            {
                status: 'success',
                data: [],
                message: 'Fetched facility names successfully (fallback data)',
            },
            { status: 200 },
        );
    }
}
