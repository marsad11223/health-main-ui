import { encrypt } from '@/lib/utils';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const method = request.method;

    if (pathname === '/api/auth/activation' && method === 'POST') {
        const body = await request.json();
        const { id, phone, module, action } = body;

        if (id && phone) {
            const user = {
                message: `user ${action === 'reset' ? 'verified' : 'activated'} successful`,
                user: {
                    _id: 1,
                    uid: '9470wiopruewiur',
                    name: 'Test User',
                    phone: phone,
                    module,
                    oneTimeCode: 12345,
                },
            };
            const response = JSON.stringify({ ...user, code: 200 }, null, 2);
            return NextResponse.json(encrypt(response), { status: 200 });
        } else {
            const response = {
                error: 'Invalid user ID or Phone Number',
                code: 401,
            };
            return NextResponse.json(response, {
                status: 401,
            });
        }
    }

    return NextResponse.json(
        { error: 'Invalid endpoint or method' },
        { status: 400 },
    );
}
