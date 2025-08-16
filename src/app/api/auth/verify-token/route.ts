import { NextRequest, NextResponse } from 'next/server';
import api from '../../proxy/axios-instance';
import { decryptDataWithRSA_AES } from '@/lib/decrypt';

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get('token');

    console.log('Token:--', token);

    if (!token) {
        return NextResponse.json(
            { error: 'Token is required' },
            { status: 400 },
        );
    }

    try {
        const response = await api.get(
            `/v1/healthpro-verify-invitation-token?token=${token}`,
        );

        // if (!response.ok) {
        //     const errorData = await response.json();
        //     return NextResponse.json(
        //         { error: 'Failed to verify token', details: errorData },
        //         { status: response.status },
        //     );
        // }

        let data = await response.data;
        console.log('Data:', data);

        const decryptedData = decryptDataWithRSA_AES(data?.data);

        data = {
            ...data,
            data: decryptedData,
        };

        return NextResponse.json(data, { status: 200 });
    } catch (error) {
        console.log('Error:', error);

        return NextResponse.json(
            { error: 'An unexpected error occurred' },
            { status: 500 },
        );
    }
}
