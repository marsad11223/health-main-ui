import { REGULATORS_DB } from '@/data/regulators.db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(_req: NextRequest) {
    try {
        if (!REGULATORS_DB.organizations.length) {
            return NextResponse.json(
                {
                    message: 'Organization account not found',
                    success: false,
                },
                { status: 200 },
            );
        }
        const organization = REGULATORS_DB.organizations[0];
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
        if (!REGULATORS_DB.organizations.length) {
            return NextResponse.json(
                {
                    message: 'Organization account not found',
                    success: false,
                },
                { status: 200 },
            );
        }

        const body = await req.json();

        if (
            !(
                body.city &&
                body.phone &&
                body.email &&
                body.directorName &&
                body.directorEmail &&
                body.directorPhone &&
                body.registrationNumber
            )
        ) {
            return NextResponse.json(
                {
                    message:
                        'Please provide name/email/phone of organization and director',
                    success: false,
                },
                { status: 400 },
            );
        }
        const organization = REGULATORS_DB.organizations[0];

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
