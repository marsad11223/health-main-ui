import { FACILITY_DB } from '@/data/facility.db';
import { getUrlParams } from '@/lib/utils';
import { NextRequest, NextResponse } from 'next/server';

// GET
export async function GET(req: NextRequest) {
    try {
        const url = new URL(req.url, 'http://localhost'); // TODO: // Ensure a base URL
        const urlSearchParams = new URLSearchParams(url.search);
        const id = urlSearchParams.get('id');

        const { page, limit, filters, search } = getUrlParams(req);

        if (id) {
            const requisition = FACILITY_DB.requisitions.find(
                (user) => user?.requisitionNumber === id,
            );

            return Response.json({
                data: requisition,
                message: 'Details retrieved successfully',
                success: true,
            });
        }

        if (page < 1 || limit < 1) {
            return NextResponse.json(
                { message: 'Invalid page params', success: false },
                { status: 400 },
            );
        }

        let data = Array.from(FACILITY_DB.requisitions);

        if (search) {
            const lowerCaseSearch = search.toLowerCase();
            data = data.filter((x) =>
                x.itemName.toLowerCase().includes(lowerCaseSearch),
            );
        }

        if (filters) {
            for (const [key, values] of Object.entries(filters)) {
                data = data.filter((items) =>
                    values.includes(
                        items[key as keyof typeof items]?.toString(),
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
                message: 'Failed to fetch departments information',
                success: false,
            },
            {
                status,
            },
        );
    }
}

// POST
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        return NextResponse.json(
            {
                message: 'Requisition created successfully',
                success: true,
                data: body,
            },
            { status: 201 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error creating Requisition',
                success: false,
                error: e.message,
            },
            { status: 500 },
        );
    }
}

// PUT
export async function PUT(req: NextRequest) {
    try {
        const body = await req.json();

        return NextResponse.json(
            {
                message: 'Requisition updated successfully',
                success: true,
                data: body,
            },
            { status: 201 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error updating Requisition',
                success: false,
                error: e.message,
            },
            { status: 500 },
        );
    }
}
