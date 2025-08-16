import { NextRequest, NextResponse } from 'next/server';
import api from '@/app/api/proxy/axios-instance';
export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const resp = await api.post(`/upload-custom-document`, formData);

        return NextResponse.json(
            resp.data ? resp.data : { data: {}, status: 'error' },
        );
    } catch (err: any) {
        console.error('Upload error:', err?.message || err);
        return NextResponse.json(
            { error: true, message: err?.message || 'Something went wrong' },
            { status: 500 },
        );
    }
}
