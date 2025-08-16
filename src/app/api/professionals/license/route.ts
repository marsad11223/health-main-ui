import { PROFESSIONALS_DB } from '@/data/Professionals.db';
import { getUrlParams } from '@/lib/utils';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

// Read
export async function GET(request: NextRequest) {
    const searchParams = request?.nextUrl?.searchParams;
    const id = searchParams.get('id');
    if (id) {
        return Response.json({
            data: {
                ...PROFESSIONALS_DB.license_management,
            },
            message: 'Employee details retrieved successfully',
            success: true,
        });
    } else {
        const { page, limit, search } = getUrlParams(request);

        const data = search
            ? PROFESSIONALS_DB.license_management.filter((employee) =>
                  employee.licenseNo
                      .toLowerCase()
                      .startsWith(search.toLowerCase()),
              )
            : PROFESSIONALS_DB.license_management;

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
