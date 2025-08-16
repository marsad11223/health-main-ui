import { FACILITY_DB } from '@/data/facility.db';
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const facilityId = searchParams.get('facilityId');

    return Response.json({
        data: FACILITY_DB.dashboard,
        facilityId,
        message: 'Dashboard data fetched successfully',
    });
}
