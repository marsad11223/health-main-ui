import { NextResponse } from 'next/server';
import api from '@/app/api/proxy/axios-instance';

export async function PUT(request: Request) {
    try {
        const body = await request.json();

        // Transform the payload to match the external API structure
        const transformedPayload = {
            po_id: body.po_id || 'PUR-ORD-2025-00001', // Static PO ID for now
            estimated_delivery_date: body.estimated_delivery_date || '',
            notes: body.notes || '',
        };

        // Call external API
        const response = await api.put(
            '/v1/device-requisitions-acknowledge-purchase-order',
            transformedPayload,
        );

        // Handle success response from external API
        if (response.data.status === 'success') {
            return NextResponse.json(
                {
                    status: 'success',
                    message:
                        response.data.message ||
                        'Purchase order acknowledged successfully',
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
                message: 'Purchase order acknowledged successfully',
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
