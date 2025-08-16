import { FACILITY_OWNER_DB } from '@/data/facilityOwner';
import { getUrlParams } from '@/lib/utils';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

// Create
export async function POST(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'Facility Created successfully',
        success: true,
        licenseNumber: body.licenseNumber,
        idNumber: 'new-id-number',
    });
}

// Read
export async function GET(request: NextRequest) {
    const searchParams = request?.nextUrl?.searchParams;
    const id = searchParams.get('id');

    console.log('id', id);

    if (id) {
        const data = FACILITY_OWNER_DB.facilitiesDetails.filter(
            (facility) => facility.id === Number(id),
        );

        return Response.json({
            data: data[0],
            message: 'Employee details retrieved successfully',
            success: true,
        });
    } else {
        const { page, limit, filters, search } = getUrlParams(request);

        const filteredFacility = search
            ? FACILITY_OWNER_DB.facility.filter((facility) =>
                  facility.facilityName
                      .toLowerCase()
                      .startsWith(search.toLowerCase()),
              )
            : FACILITY_OWNER_DB.facility;

        let data = filteredFacility.slice((page - 1) * limit, page * limit);

        if (filters) {
            for (const [key, values] of Object.entries(filters)) {
                data = data.filter((items) =>
                    values.includes(
                        items[key as keyof typeof items]?.toString(),
                    ),
                );
            }
        }

        const response: ApiResponseWithPagination<any> = {
            data,
            currentPage: page,
            totalPages: Math.ceil(filteredFacility.length / limit),
            totalItems: filteredFacility.length,
            message: 'Filtered employee list retrieved successfully',
            success: true,
        };
        return Response.json(response);
    }
}

// Update
export async function PUT(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'employee updated successfully',
        success: true,
        idNumber: body.idNumber,
    });
}
