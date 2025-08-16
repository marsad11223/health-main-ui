import { FACILITY_DB } from '@/data/facility.db';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

// Create
export async function POST(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'Cluster created successfully',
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

    let data = FACILITY_DB.clusters;

    if (ID) {
        return Response.json({
            // TODO: Update any to the correct type
            data: data.find((cluster) => cluster.id == ID),
            message: 'This is the facility owners cluster fetched successfuly',
            success: true,
        });
    } else {
        let totalItems = data.length;
        if (search) {
            data = data.filter((cluster) =>
                cluster.clusterName
                    .toLowerCase()
                    .includes(search.toLowerCase()),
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
            message: 'This is the facility owners seetings route',
            success: true,
        };
        return Response.json(response);
    }
}

// Update
export async function PUT(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'Cluster updated successfully',
        success: true,
        facilityId: body.id,
    });
}

// Delete
export async function DELETE(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'Cluster deleted successfully',
        success: true,
        facilityId: body.facilityId,
        roleId: body.roleId,
    });
}
