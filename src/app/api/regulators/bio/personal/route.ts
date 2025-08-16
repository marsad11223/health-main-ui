import { REGULATORS_DB } from '@/data/regulators.db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(_req: NextRequest) {
    try {
        if (!REGULATORS_DB.regulators.length) {
            return NextResponse.json(
                {
                    message: 'Account not found',
                    success: false,
                },
                { status: 200 },
            );
        }
        const regulator = REGULATORS_DB.regulators[0];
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
                message: 'Failed to fetch regulator account',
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
        if (!REGULATORS_DB.regulators.length) {
            return NextResponse.json(
                {
                    message: 'Account not found',
                    success: false,
                },
                { status: 200 },
            );
        }

        const body = await req.json();

        if (!(body.name && body.email && body.phoneNumber)) {
            return NextResponse.json(
                {
                    message: 'Please provide name/email/phone',
                    success: false,
                },
                { status: 400 },
            );
        }

        delete body['designation'];
        const regulator = REGULATORS_DB.regulators[0];

        Object.assign(regulator, { ...regulator, ...body });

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
                message: 'Failed to update regulator account',
                success: false,
            },
            {
                status,
            },
        );
    }
}
