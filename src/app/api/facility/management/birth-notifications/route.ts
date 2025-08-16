import { FACILITY_DB } from '@/data/facility.db';
import { getUrlParams } from '@/lib/utils';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
    try {
        const { page, limit, filters, search } = getUrlParams(req);

        if (page < 1 || limit < 1) {
            return NextResponse.json(
                { message: 'Invalid page params', success: false },
                { status: 400 },
            );
        }

        let data = Array.from(FACILITY_DB.birthNotifications);

        if (search) {
            const lowerCaseSearch = search.toLowerCase();
            data = data.filter(
                (x) =>
                    x.firstName.toLowerCase().includes(lowerCaseSearch) ||
                    x.serialNumber.toLowerCase().includes(lowerCaseSearch) ||
                    x.idNumber
                        .toString()
                        .toLowerCase()
                        .includes(lowerCaseSearch) ||
                    x.surname!.toLowerCase().includes(lowerCaseSearch),
            );
        }

        if (filters) {
            for (const [key, values] of Object.entries(filters)) {
                data = data.filter((birthNotifications) =>
                    values.includes(
                        birthNotifications[
                            key as keyof typeof birthNotifications
                        ]!.toString(),
                    ),
                );
            }
        }

        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;

        const paginatedData = data.slice(startIndex, endIndex);

        const totalItems = data.length;
        const totalPages = Math.ceil(totalItems / limit);

        return NextResponse.json({
            data: paginatedData,
            currentPage: page,
            message: 'Success',
            success: true,
            totalPages,
            totalItems,
        });
    } catch (e: any) {
        const status = e?.response?.status ?? 500;
        const errorData = e?.response?.data ?? { error: e.message };
        return NextResponse.json(
            {
                ...errorData,
                message: 'Failed to fetch birth notifications',
                success: false,
            },
            {
                status,
            },
        );
    }
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const notification = {
            id: FACILITY_DB.birthNotifications.length
                ? FACILITY_DB.birthNotifications[
                      FACILITY_DB.birthNotifications.length - 1
                  ].id + 1
                : 1,
            ...body,
        };

        FACILITY_DB.birthNotifications.push(notification);

        return NextResponse.json(
            {
                message: 'Birth notification request created successfully',
                success: true,
                data: notification,
            },
            { status: 201 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error creating birth notification request',
                success: false,
                error: e.message,
            },
            { status: 500 },
        );
    }
}
