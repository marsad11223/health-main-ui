import { FACILITY_DB } from '@/data/facility.db';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

// Read
export async function GET(request: NextRequest) {
    const searchParams = request?.nextUrl?.searchParams;
    const page = Number(searchParams.get('page')) || 1;
    const limit = Number(searchParams.get('limit')) || 50;

    const data = FACILITY_DB.payments.slice((page - 1) * limit, page * limit);

    const response: ApiResponseWithPagination<any> = {
        data,
        currentPage: page,
        totalPages: Math.ceil(FACILITY_DB.payments.length / limit),
        totalItems: FACILITY_DB.payments.length,
        message: 'Payments list retrieved successfully',
        success: true,
    };
    return Response.json(response);
}
