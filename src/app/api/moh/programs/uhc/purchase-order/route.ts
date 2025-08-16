import api from '@/app/api/proxy/axios-instance';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
    try {
        const searchParams = req.nextUrl.searchParams;
        const id = searchParams.get('id');
        const status = searchParams.get('status');
        const search = searchParams.get('search');

        if (id) {
            // Fetch a single purchase order using the correct external endpoint
            const response = await api.get(
                '/v1/device-requisitions-fetch-single-purchase-order',
                {
                    params: { po_id: id },
                },
            );

            const data = response.data;

            if (!data) {
                return NextResponse.json(
                    {
                        error: true,
                        message: `purchase order with ID ${id} not found`,
                    },
                    { status: 404 },
                );
            }

            return NextResponse.json(
                { data, message: 'Fetched successfully' },
                { status: 200 },
            );
        } else {
            // Fetch all purchase orders with optional filters
            const response = await api.get(
                `/v1/device-requisitions-fetch-purchase-orders`,
                {
                    params: {
                        status: status,
                        search: search,
                    },
                },
            );

            return NextResponse.json(
                {
                    data: response.data?.data || [],
                    message: 'Fetched successfully',
                },
                { status: 200 },
            );
        }
    } catch (error: any) {
        console.error('Error fetching purchase orders:', error);

        const status = error?.response?.status || 500;
        const message =
            error?.response?.data?.message || 'Failed to fetch purchase orders';

        return NextResponse.json({ error: true, message }, { status });
    }
}
