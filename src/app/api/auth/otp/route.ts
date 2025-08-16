import { encrypt } from '@/lib/utils';
import { NextRequest, NextResponse } from 'next/server';
import api from '@/app/api/proxy/axios-instance';
export async function POST(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const method = request.method;
    //let message = '';
    let code: number | null = null;
    let user: any = null;
    if (pathname === '/api/auth/otp' && method === 'POST') {
        const body = await request.json();
        const { phone, oneTimeCode, module, email, payload } = body;
        if (payload) {
            const resp = await api.post(`/v1/healthpro-complete-login`, {
                data: payload,
            });

            const res = NextResponse.json(
                resp.data ? resp.data : { data: {}, status: 'error' },
            );

            const setCookieHeader = resp.headers['set-cookie'];
            const sessionIdHeader = resp.headers['session-id'];

            if (Array.isArray(setCookieHeader)) {
                setCookieHeader.forEach((cookie: string) => {
                    const [nameValue, ...rest] = cookie.split(';'); // eslint-disable-line @typescript-eslint/no-unused-vars
                    const [name, value] = nameValue.split('=');
                    if (name && value) {
                        res.cookies.set(name.trim(), value.trim(), {
                            httpOnly: true,
                            secure: process.env.NODE_ENV === 'production',
                            path: '/',
                        });
                    }
                });
            }

            if (sessionIdHeader) {
                res.cookies.set('session-id', sessionIdHeader, {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === 'production',
                    path: '/',
                });
            }
            return res;
        } else if (oneTimeCode === 12345 && !payload && module) {
            //message = 'OTP verification successful!';
            user = {
                _id: 1,
                uid: '9470wiopruewiur',
                module,
                phone,
                name: 'Test User',
                email: email,
            };
            code = 200;

            // Return user data but don't set cookies manually
            return NextResponse.json(
                encrypt(JSON.stringify({ ...user, code }, null, 2)),
                { status: code },
            );
        }
    }
}
