import { FACILITY_DB } from '@/data/facility.db';
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const mohId = searchParams.get('mohId');

    return Response.json({
        data: FACILITY_DB.dashboard,
        mohId,
        message: 'Dashboard data fetched successfully',
    });
}
