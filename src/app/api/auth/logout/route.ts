import { NextResponse } from 'next/server';
import api from '@/app/api/proxy/axios-instance';

export async function GET() {
    const resp = await api.get(`/v1/healthpro-logout`);

    const response = new NextResponse(
        JSON.stringify({ message: resp?.data?.message }),
        {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
            },
        },
    );

    const cookieNames = [
        'full_name',
        'INGRESSCOOKIE',
        'session-id',
        'sid',
        'system_user',
        'user_id', // add custom cookies here
    ];

    cookieNames.forEach((cookieName) => {
        response.cookies.set(cookieName, '', {
            path: '/',
            expires: new Date(0),
        });
    });

    return response;
}
