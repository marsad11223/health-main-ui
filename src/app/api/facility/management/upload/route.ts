// /app/api/upload/route.ts
import { NextResponse } from 'next/server';

export async function POST() {
    try {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        return NextResponse.json({
            success: true,
            message: 'File uploaded successfully',
        });
    } catch (error) {
        console.error('Error uploading file:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to upload file' },
            { status: 500 },
        );
    }
}
