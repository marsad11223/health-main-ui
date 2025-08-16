import api from '@/app/api/proxy/axios-instance';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const response = await api.get(
            '/v1/device-requisitions-get-item-types',
        );

        const data = response.data;

        if (!data) {
            return NextResponse.json(
                {
                    error: true,
                    message: `Something went wrong while fetching device names`,
                },
                { status: 404 },
            );
        }

        return NextResponse.json(
            { data, message: 'Fetched successfully' },
            { status: 200 },
        );
    } catch (error: any) {
        console.error('Error fetching requisitions:', error);

        const status = error?.response?.status || 500;
        const message =
            error?.response?.data?.message || 'Failed to fetch requisitions';

        return NextResponse.json({ error: true, message }, { status });
    }
}
