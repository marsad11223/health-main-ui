import api from '@/app/api/proxy/axios-instance';
import { encryptDataWithRSA_AES } from '@/lib/encryptor';
import { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
    const body = await req.json();

    const encryptedBody = encryptDataWithRSA_AES(body);
    try {
        const res = await api.post('/v1/healthpro-reset-password', {
            data: encryptedBody,
        });
        return Response.json(res.data);
    } catch (error: any) {
        const status = error.response?.status || 500;
        const message = error.response?.data?.message || 'Something went wrong';

        return Response.json({ status: 'error', message, error }, { status });
    }
}
