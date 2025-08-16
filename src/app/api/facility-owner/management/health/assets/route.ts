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

        let data = Array.from(FACILITY_DB.assets);

        if (search) {
            const lowerCaseSearch = search.toLowerCase();
            data = data.filter(
                (x) =>
                    x.equipmentMake.toLowerCase().includes(lowerCaseSearch) ||
                    x.equipmentName.toLowerCase().includes(lowerCaseSearch) ||
                    x.equipmentType.toLowerCase().includes(lowerCaseSearch) ||
                    x.manufacturer.toLowerCase().includes(lowerCaseSearch) ||
                    x.model.toLowerCase().includes(lowerCaseSearch) ||
                    x.serialNumber.toLowerCase().includes(lowerCaseSearch) ||
                    x.utilizationRate.toLowerCase().includes(lowerCaseSearch),
            );
        }

        if (filters) {
            for (const [key, values] of Object.entries(filters)) {
                data = data.filter((asset) =>
                    values.includes(
                        asset[key as keyof typeof asset].toString(),
                    ),
                );
            }
        }

        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;

        const paginatedAssets = data.slice(startIndex, endIndex);

        const totalItems = data.length;
        const totalPages = Math.ceil(totalItems / limit);

        return NextResponse.json({
            data: paginatedAssets,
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
            { ...errorData, message: 'Failed to fetch assets', success: false },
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

        const newAsset = {
            id: FACILITY_DB.assets.length
                ? FACILITY_DB.assets[FACILITY_DB.assets.length - 1].id + 1
                : 1,
            ...body,
        };

        FACILITY_DB.assets.push(newAsset);

        return NextResponse.json(
            {
                message: 'Asset created successfully',
                success: true,
                data: newAsset,
            },
            { status: 201 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error creating asset',
                success: false,
                error: e.message,
            },
            { status: 500 },
        );
    }
}

export async function DELETE() {
    try {
        return NextResponse.json(
            {
                message: 'Deleted successfully',
                success: true,
            },
            { status: 201 },
        );
    } catch (e: any) {
        return NextResponse.json(
            { message: e?.message, success: false },
            { status: 500 },
        );
    }
}
