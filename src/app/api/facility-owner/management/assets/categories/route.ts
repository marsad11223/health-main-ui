import { FACILITY_OWNER_DB } from '@/data/facilityOwner';
import { getUrlParams } from '@/lib/utils';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

// Create
export async function POST(request: NextRequest) {
    const body = await request.json();

    const newCategory = {
        id: (FACILITY_OWNER_DB.assetCategories.length + 1).toString(),
        name: body.name,
        code: body.code,
        description: body.description,
        dateCreated: new Date().toLocaleDateString('en-GB'), // format: DD/MM/YYYY
    };

    return Response.json({
        message: 'Asset category created successfully',
        success: true,
        data: newCategory,
    });
}

// Read
export async function GET(request: NextRequest) {
    const searchParams = request?.nextUrl?.searchParams;
    const id = searchParams.get('id');

    console.log('id', id);

    if (id) {
        const data = FACILITY_OWNER_DB.assetCategories.find(
            (category) => category.id === id,
        );

        return Response.json({
            data,
            message: 'Asset category details retrieved successfully',
            success: true,
        });
    } else {
        const { page, limit, filters, search } = getUrlParams(request);

        const filteredAssetCategories = search
            ? FACILITY_OWNER_DB.assetCategories.filter((category) =>
                  category.name.toLowerCase().startsWith(search.toLowerCase()),
              )
            : FACILITY_OWNER_DB.assetCategories;

        let data = filteredAssetCategories.slice(
            (page - 1) * limit,
            page * limit,
        );

        if (filters) {
            for (const [key, values] of Object.entries(filters)) {
                data = data.filter((items) =>
                    values.includes(
                        items[key as keyof typeof items]?.toString(),
                    ),
                );
            }
        }

        const response: ApiResponseWithPagination<any> = {
            data,
            currentPage: page,
            totalPages: Math.ceil(filteredAssetCategories.length / limit),
            totalItems: filteredAssetCategories.length,
            message: 'Asset category list retrieved successfully',
            success: true,
        };

        return Response.json(response);
    }
}

// Update
export async function PUT(request: NextRequest) {
    const body = await request.json();
    const index = FACILITY_OWNER_DB.assetCategories.findIndex(
        (cat) => cat.id === body.id,
    );

    if (index !== -1) {
        FACILITY_OWNER_DB.assetCategories[index] = {
            ...FACILITY_OWNER_DB.assetCategories[index],
            ...body,
        };

        return Response.json({
            message: 'Asset category updated successfully',
            success: true,
            data: FACILITY_OWNER_DB.assetCategories[index],
        });
    } else {
        return Response.json(
            {
                message: 'Asset category not found',
                success: false,
            },
            { status: 404 },
        );
    }
}

// Delete
export async function DELETE(request: NextRequest) {
    const body = await request.json();
    const index = FACILITY_OWNER_DB.assetCategories.findIndex(
        (cat) => cat.id === body.id,
    );

    if (index !== -1) {
        FACILITY_OWNER_DB.assetCategories.splice(index, 1);
        return Response.json({
            message: 'Asset category deleted successfully',
            success: true,
        });
    } else {
        return Response.json(
            {
                message: 'Asset category not found',
                success: false,
            },
            { status: 404 },
        );
    }
}
