import { MOH_DB } from '@/data/moh.db';
import { getUrlParams } from '@/lib/utils';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest, NextResponse } from 'next/server';

export function GET(request: NextRequest) {
    const { filters, search } = getUrlParams(request);

    const searchParams = request.nextUrl.searchParams;
    const licensed = searchParams.get('licensed');
    const metric = searchParams.get('metric');

    let data = [] as any[];
    if (metric === 'healthFacilities') {
        data = MOH_DB.overview.healthFacilities;
    } else if (metric === 'healthProfessionals') {
        data = MOH_DB.overview.healthProfessionalsOverview;
    }

    if (licensed === 'true') {
        data = data?.filter((i) => i.licenseNumber.length > 0);
    } else if (licensed === 'false') {
        data = data?.filter((i) => i.licenseNumber.length === 0);
    }

    if (search) {
        data = data?.filter((i) =>
            i.name.toLowerCase().includes(search.toLowerCase()),
        );
    }

    if (filters) {
        for (const [key, values] of Object.entries(filters)) {
            data = data.filter((facility) =>
                values.includes(
                    (facility[key as keyof typeof facility] ?? '').toString(),
                ),
            );
        }
    }

    const response: ApiResponseWithPagination<any> = {
        data: data || [],
        currentPage: 1,
        totalItems: data?.length,
        totalPages: 1,
        success: true,
        message: `Dashboard Overview for ${searchParams.get('metric')}`,
    };
    return Response.json(response);
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const Caders = body;

        return NextResponse.json(
            {
                message: 'Cadres Added successfully',
                success: true,
                data: Caders,
            },
            { status: 201 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error creating Bank',
                success: false,
                error: e.message,
            },
            { status: 500 },
        );
    }
}
