import { NextRequest } from 'next/server';

// Create
export async function POST(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'Verified',
        success: true,
        licenseNumber: body.licenseNumber,
        idNumber: 'new-id-number',
    });
}
