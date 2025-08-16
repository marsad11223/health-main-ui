import { FACILITY_DB } from '@/data/facility.db';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

// Create/Block
export async function POST(request: NextRequest) {
    const body = await request.json();
    const searchParams = request?.nextUrl?.searchParams;
    const block = Number(searchParams.get('block')) ?? false;

    // Block user if block query param is set to true
    if (block) {
        return Response.json({
            message: 'User blocked successfully',
            success: true,
            facilityId: body.facilityId,
            userId: body.userId,
        });
    }

    // Else Create user
    return Response.json({
        message: 'User created successfully',
        success: true,
        body,
    });
}

// Read
export async function GET(request: NextRequest) {
    const searchParams = request?.nextUrl?.searchParams;
    const page = Number(searchParams.get('page')) || 1;
    const limit = Number(searchParams.get('limit')) || 50;
    const search = searchParams.get('search') || '';

    let data = FACILITY_DB.users;

    let totalItems = data.length;
    if (search) {
        data = data.filter((user) => {
            const name = `${user.firstName} ${user.lastName}`;
            return (
                name.toLowerCase().includes(search.toLowerCase()) ||
                user.email.toLowerCase().includes(search.toLowerCase())
            );
        });
        totalItems = data.length;
    }

    data = data.slice((page - 1) * limit, page * limit);

    const response: ApiResponseWithPagination<any> = {
        // TODO: Update any to the correct type
        data,
        currentPage: page,
        totalPages: Math.ceil(FACILITY_DB.users.length / limit),
        totalItems,
        message: 'This is the facility management users route',
        success: true,
    };
    return Response.json(response);
}

// Update
export async function PUT(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'User updated successfully',
        success: true,
        body,
    });
}

// Delete
export async function DELETE(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'User deleted successfully',
        success: true,
        facilityId: body.facilityId,
        userId: body.userId,
    });
}
