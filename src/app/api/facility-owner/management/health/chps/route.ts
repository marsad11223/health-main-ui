import { FACILITY_DB } from '@/data/facility.db';
import { getUrlParams } from '@/lib/utils';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
    const { page, limit, filters, search, id } = getUrlParams(req);

    if (id) {
        const user = FACILITY_DB.chp.find((user) => user.id === id);

        return Response.json({
            data: user,
            message: 'CHP details retrieved successfully',
            success: true,
        });
    } else {
        if (page < 1 || limit < 1) {
            return NextResponse.json(
                { message: 'Invalid page params', success: false },
                { status: 400 },
            );
        }
        try {
            let data = Array.from(FACILITY_DB.chp);

            if (search) {
                const lowerCaseSearch = search.toLowerCase();
                data = data.filter(
                    (x) =>
                        x.cluster.toLowerCase().includes(lowerCaseSearch) ||
                        x.name.toLowerCase().includes(lowerCaseSearch) ||
                        x.idNumber
                            .toString()
                            .toLowerCase()
                            .includes(lowerCaseSearch) ||
                        x.role.toLowerCase().includes(lowerCaseSearch),
                );
            }

            if (filters) {
                for (const [key, values] of Object.entries(filters)) {
                    data = data.filter((chp) =>
                        values.includes(
                            chp[key as keyof typeof chp]!.toString(),
                        ),
                    );
                }
            }

            const startIndex = (page - 1) * limit;
            const endIndex = startIndex + limit;

            const paginatedCHPs = data.slice(startIndex, endIndex);

            const totalItems = data.length;
            const totalPages = Math.ceil(totalItems / limit);

            return NextResponse.json({
                data: paginatedCHPs,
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
                    message: 'Failed to fetch chp',
                    success: false,
                },
                {
                    status,
                },
            );
        }
    }
}

// POST
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const bank = body;

        return NextResponse.json(
            {
                message: 'CHP Created successfully',
                success: true,
                data: bank,
            },
            { status: 201 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error creating CHP',
                success: false,
                error: e.message,
            },
            { status: 500 },
        );
    }
}
