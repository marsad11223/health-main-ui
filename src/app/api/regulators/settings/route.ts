import { REGULATOR_DATA } from '@/data/regulators.db';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

// Create
export async function POST(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'License created successfully',
        success: true,
        data: body?.data,
        activeTab: body?.activeTab,
    });
}

// Read
export async function GET(request: NextRequest) {
    const searchParams = request?.nextUrl?.searchParams;
    const currentTab =
        searchParams.get('currentTab') ??
        Number(searchParams.get('currentTab')) ??
        0; // Can be used later
    const page = Number(searchParams.get('page'));
    const limit = Number(searchParams.get('limit')) || 20;
    const id = searchParams.get('id');
    const search = searchParams.get('search') || '';

    if (id) {
        // Fetch a single item by ID
        const item = REGULATOR_DATA?.[currentTab as number]
            ?.flat()
            .find((item) => item.id === id); // Ensure the data structure has `id` and `facilityType`

        if (!item) {
            return Response.json(
                { message: 'Item not found', success: false },
                { status: 404 },
            );
        }

        return Response.json({
            message: 'Item fetched successfully',
            success: true,
            data: item,
        });
    }

    const LicenseData = REGULATOR_DATA?.[currentTab as number]?.slice(
        (page - 1) * limit,
        page * limit,
    );

    let totalItems = REGULATOR_DATA?.[currentTab as number].length;
    let data;

    if (search) {
        data = LicenseData.filter((license) => {
            const name = `${license.licenseName}`;
            return name.toLowerCase().includes(search.toLowerCase());
        });
        totalItems = data.length;
    }

    const response: ApiResponseWithPagination<any> = {
        data: search ? data : LicenseData, // TODO: Update with correct data type
        currentPage: page,
        totalPages: Math.ceil(
            REGULATOR_DATA?.[currentTab as number].length / limit,
        ),
        totalItems,
        message: 'Professional routes are added',
        success: true,
    };
    return Response.json(response);
}

// Delete
export async function DELETE(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'License deleted successfully',
        success: true,
        ativeTab: body?.activeTab,
    });
}

// Update
export async function PUT() {
    return Response.json({
        message: 'License updated successfully',
        success: true,
    });
}
