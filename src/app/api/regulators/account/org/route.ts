import { REGULATORS_DB } from '@/data/regulators.db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(_req: NextRequest) {
    try {
        if (!REGULATORS_DB.organizationsBio.length) {
            return NextResponse.json(
                {
                    message: 'Organization account not found',
                    success: false,
                },
                { status: 200 },
            );
        }
        const organization = REGULATORS_DB.organizationsBio[0];

        console.log(organization);

        return NextResponse.json(
            {
                data: organization,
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
                message: 'Failed to fetch organization account',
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
        if (!REGULATORS_DB.organizationsBio.length) {
            return NextResponse.json(
                {
                    message: 'Organization account not found',
                    success: false,
                },
                { status: 200 },
            );
        }

        const body = await req.json();

        const organization = REGULATORS_DB.organizationsBio[0];

        Object.assign(organization, { ...organization, ...body });

        return NextResponse.json(
            {
                data: organization,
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
                message: 'Failed to update organization account',
                success: false,
            },
            {
                status,
            },
        );
    }
}
