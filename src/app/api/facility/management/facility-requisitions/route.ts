import api from '@/app/api/proxy/axios-instance';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
    try {
        const searchParams = req.nextUrl.searchParams;
        const params = Object.fromEntries(searchParams.entries());
        const id = searchParams.get('id');

        if (id) {
            // Fetch a single requisition using the correct external endpoint
            const response = await api.get(
                '/v1/single-device-requisition-request',
                {
                    params: { request_id: id },
                },
            );

            const data = response.data;

            if (!data) {
                return NextResponse.json(
                    {
                        error: true,
                        message: `Requisition with ID ${id} not found`,
                    },
                    { status: 404 },
                );
            }

            return NextResponse.json(
                { data, message: 'Fetched successfully' },
                { status: 200 },
            );
        } else {
            // Fetch all requisitions
            const response = await api.get(`/v1/device-requisition-requests`, {
                params,
            });

            return NextResponse.json(
                {
                    data: response.data?.data || [],
                    message: 'Fetched successfully',
                },
                { status: 200 },
            );
        }
    } catch (error: any) {
        const status = error?.response?.status || 500;
        const message =
            error?.response?.data?.message || 'Failed to fetch requisitions';

        return NextResponse.json({ error: true, message }, { status });
    }
}

export async function POST(req: NextRequest) {
    try {
        const data = await req.json();

        // Create requisition
        const response = await api.post(
            '/v1/new-device-requisition-request',
            data,
        );

        return NextResponse.json(
            {
                data: response.data,
                message: 'Requisition created successfully',
            },
            { status: 201 },
        );
    } catch (error: any) {
        const status = error?.response?.status || 500;
        const message =
            error?.response?.data?.message || 'Failed to create requisition';

        return NextResponse.json({ error: true, message }, { status });
    }
}
