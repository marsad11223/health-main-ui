import api from '@/app/api/proxy/axios-instance';
import { IdVarificationSchema } from '@/lib/constants/schema';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    const { identification_type, identification_number, mode } =
        await req.json();

    const params: IdVarificationSchema = {
        identification_type,
        identification_number,
        mode,
    };

    try {
        const response = await api.get(`/v1/healthpro-registration-send-otp`, {
            params,
        });

        return NextResponse.json(response.data);
    } catch (error: any) {
        return NextResponse.json({ message: error.message, success: false });
    }
}
