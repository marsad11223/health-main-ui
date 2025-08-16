import { NextRequest, NextResponse } from 'next/server';
import api from '@/app/api/proxy/axios-instance';
import { IdVarificationSchema } from '@/lib/constants/schema';

export async function POST(request: NextRequest) {
    const { identification_type, identification_number, mode } =
        await request.json();

    const params: IdVarificationSchema = {
        identification_type,
        identification_number,
        mode,
    };

    try {
        const response = await api.get(`/v1/healthpro-registration-verify-id`, {
            params,
        });

        return NextResponse.json(response.data);
    } catch (error: any) {
        const status = error.response?.status || 500;

        if (status === 404) {
            return NextResponse.json(
                {
                    status: 'failed',
                    message: 'Invalid National ID or not found.',
                },
                { status: 200 }, // 200 OK for not found to show the error message in the UI
            );
        }

        return NextResponse.json(
            {
                status: 'error',
                message: 'Something went wrong. Please try again.',
            },
            { status },
        );
    }
}
