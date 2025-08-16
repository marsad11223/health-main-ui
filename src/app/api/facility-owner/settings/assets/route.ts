import { FACILITY_DB } from '@/data/facility.db';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

// Create
export async function POST(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'asset setting created successfully',
        success: true,
        facilityId: body.id,
    });
}

// Read
export async function GET(request: NextRequest) {
    const searchParams = request?.nextUrl?.searchParams;
    const page = Number(searchParams.get('page')) || 1;
    const limit = Number(searchParams.get('limit')) || 50;
    const search = searchParams.get('search') || '';
    const ID = searchParams.get('id') || '';

    let data = FACILITY_DB.assetSettings;

    if (ID) {
        return Response.json({
            // TODO: Update any to the correct type
            data: data.find((cluster) => cluster.id == ID),
            message:
                'This is the facility owners assets settings fetched successfuly',
            success: true,
        });
    } else {
        let totalItems = data.length;
        if (search) {
            data = data.filter((cluster) =>
                cluster.category.toLowerCase().includes(search.toLowerCase()),
            );
            totalItems = data.length;
        }
        data = data.slice((page - 1) * limit, page * limit);

        const response: ApiResponseWithPagination<any> = {
            // TODO: Update any to the correct type
            data,
            currentPage: page,
            totalPages: Math.ceil(data.length / limit),
            totalItems,
            message: 'This is the facility owners assets settings route',
            success: true,
        };
        return Response.json(response);
    }
}

// Update
export async function PUT(request: NextRequest) {
    const body = await request.json();
    console.log('body:', body);

    return Response.json({
        message: 'asset settings updated successfully',
        success: true,
    });
}

// Delete
export async function DELETE(request: NextRequest) {
    const body = await request.json();
    console.log('body:', body);

    return Response.json({
        message: 'asset settings deleted successfully',
        success: true,
    });
}
