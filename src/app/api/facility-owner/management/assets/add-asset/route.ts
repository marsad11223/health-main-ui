import { NextResponse } from 'next/server';

export async function POST() {
    try {
        return NextResponse.json({
            message: 'Asset created successfully',
            success: true,
        });
    } catch (error) {
        console.error('Error parsing form data:', error);
        return NextResponse.json(
            { message: 'Failed to add asset', success: false },
            { status: 500 },
        );
    }
}
