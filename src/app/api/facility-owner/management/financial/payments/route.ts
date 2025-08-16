import { FACILITY_DB } from '@/data/facility.db';
import { getUrlParams } from '@/lib/utils';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

// Read
export async function GET(request: NextRequest) {
    const searchParams = request?.nextUrl?.searchParams;
    const idNumber = searchParams.get('idNumber');
    if (idNumber) {
        return Response.json({
            data: { ...FACILITY_DB.paymentDetails, idNumber: idNumber },
            message: 'payment details retrieved successfully',
            success: true,
        });
    } else {
        const { page, limit, filters, search } = getUrlParams(request);

        const filteredEmployees = search
            ? FACILITY_DB.employees.filter((employee) =>
                  employee.licenseNumber
                      .toLowerCase()
                      .startsWith(search.toLowerCase()),
              )
            : FACILITY_DB.employees;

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
            message: 'Filtered payments list retrieved successfully',
            success: true,
        };
        return Response.json(response);
    }
}
