import api from '@/app/api/proxy/axios-instance';
import { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
    const body = await req.json();
    try {
        const response = await api.post('/v1/healthpro-forgot-password', body);
        console.log('Response:', response.data);
        return Response.json(response.data);
    } catch (error: any) {
        const status = error.response?.status || 500;
        const message = error.response?.data?.message || 'Something went wrong';

        return Response.json({ status: 'error', message }, { status });
    }
}
