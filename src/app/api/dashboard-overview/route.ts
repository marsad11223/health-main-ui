import { FACILITY_DB } from '@/data/facility.db';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

export function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const licensed = searchParams.get('licensed');
    const search = searchParams.get('search');

    let data = FACILITY_DB.dashboard.overview.healthProfessionals;

    if (licensed === 'true') {
        data = data.filter((i) => i.licenseNumber.length > 0);
    } else if (licensed === 'false') {
        data = data.filter((i) => i.licenseNumber.length === 0);
    }

    if (search) {
        data = data.filter((i) =>
            i.name.toLowerCase().includes(search.toLowerCase()),
        );
    }

    const response: ApiResponseWithPagination<any> = {
        data,
        currentPage: 1,
        totalItems: data.length,
        totalPages: 1,
        success: true,
        message: `Dashboard Overview for ${searchParams.get('metric')}`,
    };
    return Response.json(response);
}
