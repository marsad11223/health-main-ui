import { FACILITY_DB } from '@/data/facility.db';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

// Create
export async function POST(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'Account added successfully',
        success: true,
        accountNumber: body.accountNumber,
    });
}

// Read
export async function GET(request: NextRequest) {
    const searchParams = request?.nextUrl?.searchParams;
    const accountNumber = searchParams.get('accountNumber');
    if (accountNumber) {
        return Response.json({
            data: {
                ...FACILITY_DB.accountDetails,
                accountNumber: accountNumber,
            },
            message: 'Account details retrieved successfully',
            success: true,
        });
    } else {
        const page = Number(searchParams.get('page')) || 1;
        const limit = Number(searchParams.get('limit')) || 50;

        const data = FACILITY_DB.accounts.slice(
            (page - 1) * limit,
            page * limit,
        );

        const response: ApiResponseWithPagination<any> = {
            data,
            currentPage: page,
            totalPages: Math.ceil(FACILITY_DB.accounts.length / limit),
            totalItems: FACILITY_DB.accounts.length,
            message: 'Account list retrieved successfully',
            success: true,
        };
        return Response.json(response);
    }
}
// Update
export async function PUT(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'Account updated successfully',
        success: true,
        accountNumber: body.accountNumber,
    });
}

// Delete
export async function DELETE(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'Account deleted successfully',
        success: true,
        accountNumber: body.accountNumber,
    });
}
