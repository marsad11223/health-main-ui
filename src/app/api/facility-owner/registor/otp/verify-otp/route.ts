// app/api/auth/otp/route.ts
import api from '@/app/api/proxy/axios-instance';
import { decryptDataWithRSA_AES } from '@/lib/decrypt';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const response = await api.post(
            '/v1/healthpro-registration-verify-otp',
            body,
        );

        const data = decryptDataWithRSA_AES(response.data.message.data);

        return NextResponse.json({
            success: true,
            message: data,
        });
    } catch (error: any) {
        return NextResponse.json(
            {
                success: false,
                message: error?.response?.data?.message || 'Server Error',
            },
            { status: error?.response?.status || 500 },
        );
    }
}
