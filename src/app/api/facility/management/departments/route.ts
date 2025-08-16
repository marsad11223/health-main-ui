import { FACILITY_DB } from '@/data/facility.db';
import { getUrlParams } from '@/lib/utils';
import { NextRequest, NextResponse } from 'next/server';

// GET
export async function GET(req: NextRequest) {
    try {
        const { page, limit, filters, search } = getUrlParams(req);

        if (page < 1 || limit < 1) {
            return NextResponse.json(
                { message: 'Invalid page params', success: false },
                { status: 400 },
            );
        }

        let data = Array.from(FACILITY_DB.departments);

        if (search) {
            const lowerCaseSearch = search.toLowerCase();
            data = data.filter((x) =>
                x.departmentName.toLowerCase().includes(lowerCaseSearch),
            );
        }

        if (filters) {
            for (const [key, values] of Object.entries(filters)) {
                data = data.filter((departments) =>
                    values.includes(
                        departments[
                            key as keyof typeof departments
                        ]?.toString(),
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

        console.log(body, 'body');

        const department = body;

        return NextResponse.json(
            {
                message: 'Depratment created successfully',
                success: true,
                data: department,
            },
            { status: 201 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error creating Depratment',
                success: false,
                error: e.message,
            },
            { status: 500 },
        );
    }
}

// PUT
export async function PUT(req: NextRequest) {
    const body = await req.json();

    return Response.json({
        message: 'Department updated successfully',
        success: true,
        idNumber: body.idNumber,
    });
}

// Delete
export async function DELETE(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'Department deleted successfully',
        success: true,
        idNumber: body.idNumber,
    });
}
