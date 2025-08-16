import { MOH_DB } from '@/data/moh.db';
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
        let data = Array.from(MOH_DB.facilities);

        if (search) {
            const lowerCaseSearch = search.toLowerCase();
            data = data.filter(
                (x) =>
                    x.facilityName.toLowerCase().includes(lowerCaseSearch) ||
                    x.facilityType.toLowerCase().includes(lowerCaseSearch) ||
                    x.category.toLowerCase().includes(lowerCaseSearch) ||
                    (x.classification ?? '')
                        .toLowerCase()
                        .includes(lowerCaseSearch) ||
                    x.registration?.toLowerCase().includes(lowerCaseSearch),
            );
        }

        if (filters) {
            for (const [key, values] of Object.entries(filters)) {
                data = data.filter((facility) =>
                    values.includes(
                        (
                            facility[key as keyof typeof facility] ?? ''
                        ).toString(),
                    ),
                );
            }
        }

        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;

        data = data.slice(startIndex, endIndex);

        const totalItems = MOH_DB.facilities.length;
        const totalPages = Math.ceil(totalItems / limit);

        return NextResponse.json({
            data,
            currentPage: page,
            totalPages,
            totalItems,
            success: true,
            message: 'Ok',
        });
    } catch (e: any) {
        const status = e?.response?.status ?? 500;
        const errorData = e?.response?.data ?? { error: e.message };
        return NextResponse.json(
            {
                ...errorData,
                message: 'Failed to fetch facilities',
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

        if (!body.equipmentType || !body.equipmentName || !body.manufacturer) {
            return NextResponse.json(
                {
                    message:
                        'Missing required fields: equipmentType, equipmentName, manufacturer',
                    success: false,
                },
                { status: 400 },
            );
        }

        const newFacility = {
            id: MOH_DB.facilities.length
                ? Number(MOH_DB.facilities[MOH_DB.facilities.length - 1].id) + 1
                : 1,
            ...body,
        };

        MOH_DB.facilities.push(newFacility);

        return NextResponse.json(
            {
                message: 'Facility created successfully',
                success: true,
                data: newFacility,
            },
            { status: 201 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                success: false,
                message: 'Error creating facility',
                error: e.message,
            },
            { status: 500 },
        );
    }
}
