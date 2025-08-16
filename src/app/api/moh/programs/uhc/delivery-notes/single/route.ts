import { NextResponse } from 'next/server';
import api from '@/app/api/proxy/axios-instance';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const note_id = searchParams.get('note_id');

        if (!note_id) {
            return NextResponse.json(
                {
                    status: 'error',
                    message: 'Missing required note_id parameter',
                },
                { status: 400 },
            );
        }

        // Call external API
        const response = await api.get(
            `/v1/device-requisitions-fetch-single-delivery-note?note_id=${note_id}`,
        );

        // Handle success response from external API
        if (response.data.status === 'success') {
            return NextResponse.json(
                {
                    status: 'success',
                    message:
                        response.data.message ||
                        'Delivery note details retrieved successfully',
                    data: response.data.data || response.data,
                    status_code: response.data.status_code || 200,
                },
                { status: response.data.status_code || 200 },
            );
        }

        // Fallback for other success responses (legacy format)
        return NextResponse.json(
            {
                status: 'success',
                message: 'Delivery note details retrieved successfully',
                data: response.data,
                status_code: 200,
            },
            { status: 200 },
        );
    } catch (error: any) {
        const status = error.response?.status || 500;
        const message = error.response?.data?.message || 'Something went wrong';
        return NextResponse.json(
            {
                status: 'error',
                message,
            },
            { status },
        );
    }
}
