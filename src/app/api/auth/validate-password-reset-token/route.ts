import api from '@/app/api/proxy/axios-instance';
import { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
    const body = await req.json();

    try {
        const res = await api.get(
            '/v1/healthpro-validate-password-reset-token',
            { params: body },
        );
        return Response.json(res.data);
    } catch (error: any) {
        const status = error.response?.status || 500;
        const message = error.response?.data?.message || 'Something went wrong';

        return Response.json({ status: 'error', message }, { status });
    }
}
