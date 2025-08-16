import { NextRequest, NextResponse } from 'next/server';
import api from '@/app/api/proxy/axios-instance';
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { request_id } = body;

        if (!request_id?.length) {
            return NextResponse.json(
                { error: 'Missing or invalid request_id' },
                { status: 400 },
            );
        }

        const resp = await api.post(
            '/v1/device-requisitions-generate-purchase-order',
            body,
        );

        return NextResponse.json(resp.data ?? { data: {}, status: 'error' });
    } catch (error: any) {
        console.error('Error generating purchase order:', error);
        return NextResponse.json(
            { error: 'Internal Server Error', details: error?.message },
            { status: 500 },
        );
    }
}
