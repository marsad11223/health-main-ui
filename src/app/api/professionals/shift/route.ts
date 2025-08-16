import { NextRequest } from 'next/server';

// Create/Block
export async function POST(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'Request Posted successfully',
        success: true,
        body,
    });
}
