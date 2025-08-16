import { NextRequest, NextResponse } from 'next/server';
import api from '@/app/api/proxy/axios-instance';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const params = Object.fromEntries(searchParams.entries());

        const response = await api.get(
            '/v1/device-requisitions-sub-county-aggregation',
            {
                params,
            },
        );

        return NextResponse.json(
            {
                data: response.data.data || [],
                message: 'Fetched successfully',
            },
            { status: 200 },
        );
    } catch (error: any) {
        console.error('Error fetching county aggregation:', error);

        // Try to get status/message from external API response
        const status = error?.response?.status || 500;
        const message =
            error?.response?.data?.message ||
            'Failed to fetch county aggregation';

        return NextResponse.json({ error: true, message }, { status });
    }
}
