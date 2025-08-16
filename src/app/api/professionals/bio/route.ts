import { PROFESSIONALS_DB } from '@/data/Professionals.db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(_req: NextRequest) {
    try {
        if (!PROFESSIONALS_DB.Personel_Bio.length) {
            return NextResponse.json(
                {
                    message: 'Account not found',
                    success: false,
                },
                { status: 404 },
            );
        }

        console.log('PROFESSIONALS_DB', PROFESSIONALS_DB.Personel_Bio[0]);

        const regulator = PROFESSIONALS_DB.Personel_Bio[0];
        return NextResponse.json(
            {
                data: regulator,
                success: true,
            },
            { status: 200 },
        );
    } catch (e: any) {
        const status = e?.response?.status ?? 500;
        const errorData = e?.response?.data ?? { error: e.message };
        return NextResponse.json(
            {
                ...errorData,
                message: 'Failed to fetch account',
                success: false,
            },
            {
                status,
            },
        );
    }
}

export async function PUT(req: NextRequest) {
    try {
        if (!PROFESSIONALS_DB.Personel_Bio.length) {
            return NextResponse.json(
                {
                    message: 'Account not found',
                    success: false,
                },
                { status: 200 },
            );
        }

        const body = await req.json();

        return NextResponse.json(
            {
                data: body,
                success: true,
            },
            { status: 200 },
        );
    } catch (e: any) {
        const status = e?.response?.status ?? 500;
        const errorData = e?.response?.data ?? { error: e.message };
        return NextResponse.json(
            {
                ...errorData,
                message: 'Failed to update regulator account',
                success: false,
            },
            {
                status,
            },
        );
    }
}
