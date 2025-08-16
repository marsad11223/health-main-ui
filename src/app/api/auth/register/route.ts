import { NextRequest, NextResponse } from 'next/server';
import api from '../../proxy/axios-instance';
import { encryptDataWithRSA_AES } from '@/lib/encryptor';
import axios from 'axios';
import { decryptDataWithRSA_AES } from '@/lib/decrypt';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const payload = encryptDataWithRSA_AES(body);

        const response = await api.post(
            '/v1/healthpro-register-organization-user',
            { request_data: payload },
            {
                headers: {
                    'Content-Type': 'application/json',
                },
            },
        );

        const data = await decryptDataWithRSA_AES(response?.data?.data);

        return NextResponse.json({
            success: true,
            message: 'Registration successful',
            data: data,
        });
    } catch (error: unknown) {
        // Axios error handling
        console.error('Error in registration:', error);
        if (axios.isAxiosError(error)) {
            const backendData = error.response?.data;

            let message = 'Something went wrong. Please try again later.';

            if (backendData?._server_messages) {
                try {
                    const messages = JSON.parse(backendData._server_messages);

                    const parsed = JSON.parse(messages[0]);

                    message = parsed.message || message;
                } catch (e) {
                    console.error('Error parsing _server_messages:', e);
                }
            } else if (backendData?.message) {
                message = backendData.message;
            }

            return NextResponse.json(
                {
                    success: false,
                    message,
                },
                {
                    status: 400, // You can use 409 if it's a duplicate
                },
            );
        }

        // Fallback error
        return NextResponse.json(
            {
                success: false,
                message: 'Unexpected server error.',
            },
            { status: 500 },
        );
    }
}
