import { PROFESSIONALS_DB } from '@/data/Professionals.db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json(
                { error: 'ID parameter is required' },
                { status: 400 },
            );
        }

        const profile = PROFESSIONALS_DB.Profile;

        console.log(profile, 'profile');

        if (!profile) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 },
            );
        }

        return NextResponse.json({ data: profile }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { error: error || 'An unexpected error occurred' },
            { status: 500 },
        );
    }
}
