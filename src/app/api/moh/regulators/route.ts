import { MOH_DB } from '@/data/moh.db';
import { getUrlParams } from '@/lib/utils';
import { NextRequest, NextResponse } from 'next/server';

// Create
export async function POST(request: NextRequest) {
    const body = await request.json();

    return Response.json(
        {
            message: 'Form Submitted successfully',
            success: true,
            data: body.data,
        },
        { status: 201 },
    );
}

export async function GET(req: NextRequest) {
    try {
        const { page, limit, search, id, currentTab } = getUrlParams(req);

        // Fetch data based on the currentTab and id
        if (id) {
            if (currentTab === 'professionals') {
                return getRegulatorDetails(id);
            } else if (currentTab === 'regulatorDetails') {
                return getRegulatorProfessionals(id, page, limit, search || '');
            }
        }

        // Default case: Fetch all regulators
        return getPaginatedData(
            MOH_DB.regulators,
            page,
            limit,
            search || '',
            'regulatoryBodyName',
        );
    } catch (error: any) {
        return NextResponse.json(
            { message: error.message, success: false },
            { status: 500 },
        );
    }
}

export async function DELETE(_req: NextRequest) {
    try {
        const { id } = getUrlParams(_req);

        if (!id) {
            return NextResponse.json(
                {
                    message:
                        'ID parameter is required for deleting an Regulator',
                },
                { status: 400 },
            );
        }

        const regulatorIndex = MOH_DB.regulators.findIndex(
            (regulator) => Number(regulator.id) === Number(id),
        );

        if (regulatorIndex === -1) {
            return NextResponse.json(
                {
                    message: `Regulator with ID ${id} not found`,
                    success: false,
                },
                { status: 404 },
            );
        }

        const deletedFacility = MOH_DB.regulators.splice(regulatorIndex, 1);

        return NextResponse.json(
            {
                success: true,
                message: 'Regulator deleted successfully',
                data: deletedFacility[0],
            },
            { status: 200 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error deleting Regulator',
                error: e.message,
                success: false,
            },
            { status: 500 },
        );
    }
}

/**
 * Get details of a single regulator by ID.
 */
function getRegulatorDetails(id: number) {
    const item = MOH_DB.regulators.find((item) => item.id == id);

    if (!item) {
        return NextResponse.json(
            { message: 'Item not found', success: false },
            { status: 404 },
        );
    }

    return NextResponse.json({
        message: 'Item fetched successfully',
        success: true,
        data: item,
    });
}

/**
 * Get professionals under a specific regulator, with pagination and search.
 */
function getRegulatorProfessionals(
    id: number,
    page: number,
    limit: number,
    search?: string | undefined,
) {
    const data = MOH_DB.regulator_professionals.filter(
        (item) => item?.regulator_id == id,
    );

    if (!data.length) {
        return NextResponse.json(
            { message: 'Item not found', success: false },
            { status: 404 },
        );
    }

    return getPaginatedData(data, page, limit, search, 'licenseNo');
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
