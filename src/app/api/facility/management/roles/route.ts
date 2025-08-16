import { FACILITY_DB } from '@/data/facility.db';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

// Create
export async function POST(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'Role created successfully',
        success: true,
        facilityId: body.facilityId,
        roleId: 'new-role-id',
    });
}

// Read
export async function GET(request: NextRequest) {
    const searchParams = request?.nextUrl?.searchParams;
    const page = Number(searchParams.get('page')) || 1;
    const limit = Number(searchParams.get('limit')) || 50;
    const search = searchParams.get('search') || '';

    let data = FACILITY_DB.roles;

    let totalItems = data.length;
    if (search) {
        data = data.filter((role) =>
            role.name.toLowerCase().includes(search.toLowerCase()),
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
        message: 'This is the facility management roles route',
        success: true,
    };
    return Response.json(response);
}

// Update
export async function PUT(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'Role updated successfully',
        success: true,
        facilityId: body.facilityId,
        roleId: body.roleId,
    });
}

// Delete
export async function DELETE(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'Role deleted successfully',
        success: true,
        facilityId: body.facilityId,
        roleId: body.roleId,
    });
}
