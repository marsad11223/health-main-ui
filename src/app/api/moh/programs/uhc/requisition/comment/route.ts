import { NextRequest, NextResponse } from 'next/server';
import api from '@/app/api/proxy/axios-instance';

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const documentType =
            searchParams.get('document_type') || 'Purchase Order';
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json(
                { data: {}, status: 'error', message: 'Missing ID' },
                { status: 400 },
            );
        }

        try {
            const resp = await api.get(
                `/v1/healthpro-get-comments?document_type=${documentType}&id=${id}`,
            );

            return NextResponse.json(
                resp.data
                    ? { status: resp.status, emailResponse: resp.data }
                    : { data: {}, status: 'error' },
            );
        } catch (apiError: any) {
            console.error(
                'Backend API Error:',
                apiError?.response?.data || apiError,
            );
            return NextResponse.json(
                {
                    data: {},
                    status: 'error',
                    message: 'Failed to fetch comments list',
                },
                { status: 500 },
            );
        }
    } catch (error: any) {
        console.error('Unhandled API Error:', error?.message || error);
        return NextResponse.json(
            { data: {}, status: 'error', message: 'Server error' },
            { status: 500 },
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { payload } = body;

        if (payload) {
            try {
                const resp = await api.post(
                    `/v1/healthpro-add-comment`,
                    payload,
                );

                return NextResponse.json(
                    resp.data
                        ? { status: resp.status, emailResponse: resp.data }
                        : { data: {}, status: 'error' },
                );
            } catch (apiError: any) {
                console.error(
                    'Backend API Error:',
                    apiError?.response?.data || apiError,
                );
                return NextResponse.json(
                    {
                        data: {},
                        status: 'error',
                        message: 'Failed to add comment',
                    },
                    { status: 500 },
                );
            }
        }

        return NextResponse.json(
            { data: {}, status: 'error', message: 'Payload missing' },
            { status: 400 },
        );
    } catch (error: any) {
        console.error('Unhandled API Error:', error?.message || error);
        return NextResponse.json(
            { data: {}, status: 'error', message: 'Server error' },
            { status: 500 },
        );
    }
}
