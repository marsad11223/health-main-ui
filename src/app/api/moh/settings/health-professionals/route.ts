import { MOH_DB } from '@/data/moh.db';
import { getUrlParams } from '@/lib/utils';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
    try {
        const { page, limit, search } = getUrlParams(req);

        // Default case: Fetch all regulators
        return getPaginatedData(
            MOH_DB.healthProfessionals,
            page,
            limit,
            search || '',
            'cadreName',
        );
    } catch (error: any) {
        return NextResponse.json(
            { message: error.message, success: false },
            { status: 500 },
        );
    }
}

/**
 * General function to paginate and filter data.
 */
function getPaginatedData(
    data: any[],
    page: number,
    limit: number,
    search?: string,
    searchField?: string,
) {
    // Apply search filtering
    if (search && searchField) {
        data = data.filter((item) =>
            String(item[searchField])
                .toLowerCase()
                .includes(search.toLowerCase()),
        );
    }

    // Apply pagination
    const startIndex = (page - 1) * limit;
    const pagedData = data.slice(startIndex, startIndex + limit);

    return NextResponse.json({
        message: 'Data fetched successfully',
        success: true,
        data: pagedData,
        currentPage: page,
        totalPages: Math.ceil(data.length / limit),
        totalItems: data.length,
    });
}
