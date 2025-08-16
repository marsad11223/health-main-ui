import api from '@/app/api/proxy/axios-instance';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const response = await api.get('/v1/device-requisitions-get-item-name');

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
            {
                status: 'success',
                data: data?.data || [],
                message: 'Fetched successfully',
            },
            { status: 200 },
        );
    } catch (error: any) {
        console.error('Error fetching device names:', error);

        const data = [
            'Phone',
            'Desktop PC 13th Gen',
            'Laptop Dell XPS 13',
            'Tablet Samsung Galaxy',
            'Monitor LG 24"',
            'Printer HP LaserJet',
            'Scanner Canon',
            'Keyboard Logitech',
            'Mouse Wireless',
            'Headphones Sony',
        ];

        // Return dummy data on error
        return NextResponse.json(
            {
                status: 'success',
                data: data,
                message: 'Fetched device names successfully (fallback data)',
            },
            { status: 200 },
        );
    }
}
