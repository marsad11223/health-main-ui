import { FACILITY_DB } from '@/data/facility.db';
import { REGULATORS_DB } from '@/data/regulators.db';
import { getUrlParams } from '@/lib/utils';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

// Read
export async function GET(request: NextRequest) {
    const searchParams = request?.nextUrl?.searchParams;
    const idNumber = searchParams.get('idNumber');
    if (idNumber) {
        return Response.json({
            data: { ...FACILITY_DB.employeeDetails, idNumber: idNumber },
            message: 'Employee details retrieved successfully',
            success: true,
        });
    } else {
        const { page, limit, filters, search } = getUrlParams(request);

        let data = search
            ? REGULATORS_DB.health_facility_license_data.filter((item) =>
                  item.facilityName
                      .toLowerCase()
                      .startsWith(search.toLowerCase()),
              )
            : REGULATORS_DB.health_facility_license_data;

        if (filters) {
            for (const [key, values] of Object.entries(filters)) {
                data = data.filter((items) =>
                    values.includes(
                        items[key as keyof typeof items]?.toString(),
                    ),
                );
            }
        }

        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;

        const paginatedData = data.slice(startIndex, endIndex);

        const totalItems = data.length;
        const totalPages = Math.ceil(totalItems / limit);

        const response: ApiResponseWithPagination<any> = {
            data: paginatedData,
            currentPage: page,
            totalPages: totalPages,
            totalItems: totalItems,
            message: 'Filtered employee list retrieved successfully',
            success: true,
        };
        return Response.json(response);
    }
}

//

// Create
export async function POST(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'Employee created successfully',
        success: true,
        licenseNumber: body.licenseNumber,
        idNumber: 'new-id-number',
    });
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

// Delete
export async function DELETE(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'employee deleted successfully',
        success: true,
        idNumber: body.idNumber,
    });
}
