import { FACILITY_DB } from '@/data/facility.db';
import { getUrlParams } from '@/lib/utils';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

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
            ? FACILITY_DB.employees.filter((employee) =>
                  employee?.licenseNumber
                      .toLowerCase()
                      .startsWith(search.toLowerCase()),
              )
            : FACILITY_DB.employees;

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
