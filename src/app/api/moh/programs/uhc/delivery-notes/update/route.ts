import { NextResponse } from 'next/server';
import api from '@/app/api/proxy/axios-instance';

export async function PUT(request: Request) {
    try {
        const body = await request.json();

        console.log('body', body);
        // Transform the payload to match the external API structure
        const transformedPayload = {
            dn_id: body.dn_id, // Static DN ID for now
            is_draft: body.is_draft || 0,
            items: body.items || [],
        };

        // Call external API
        const response = await api.put(
            '/v1/device-requisitions-update-delivery-note',
            transformedPayload,
        );

        // Handle success response from external API
        if (response.data.status === 'success') {
            return NextResponse.json(
                {
                    status: 'success',
                    message:
                        response.data.message ||
                        'Delivery note updated successfully',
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
                message: 'Delivery note updated successfully',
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
