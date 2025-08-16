import { MOH_DB } from '@/data/moh.db';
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
            data: { ...MOH_DB.employeeDetails, idNumber: idNumber },
            message: 'Employee details retrieved successfully',
            success: true,
        });
    } else {
        const { page, limit, filters, search } = getUrlParams(request);

        const filteredEmployees = search
            ? MOH_DB.professionals.filter((employee) =>
                  employee.licenseNumber
                      .toLowerCase()
                      .startsWith(search.toLowerCase()),
              )
            : MOH_DB.professionals;

        let data = filteredEmployees.slice((page - 1) * limit, page * limit);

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
            totalPages: Math.ceil(filteredEmployees.length / limit),
            totalItems: filteredEmployees.length,
            message: 'Filtered employee list retrieved successfully',
            success: true,
        };
        return Response.json(response);
    }
}
