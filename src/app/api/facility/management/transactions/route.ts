import { FACILITY_DB } from '@/data/facility.db';
import { getUrlParams } from '@/lib/utils';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

// Read
export async function GET(request: NextRequest) {
    const { search, page, limit, filters } = getUrlParams(request);

    let filteredTransactions = search
        ? FACILITY_DB.allTransactions.filter((employee) =>
              employee.date.toLowerCase().startsWith(search.toLowerCase()),
          )
        : FACILITY_DB.allTransactions;

    if (filters) {
        for (const [key, values] of Object.entries(filters)) {
            filteredTransactions = filteredTransactions.filter((items) =>
                values.includes(items[key as keyof typeof items]?.toString()),
            );
        }
        // console.log(filteredTransactions, 'filt');
    }

    const data = filteredTransactions.slice((page - 1) * limit, page * limit);

    // console.log(data);

    const response: ApiResponseWithPagination<any> = {
        data,
        currentPage: page,
        totalPages: Math.ceil(FACILITY_DB.allTransactions.length / limit),
        totalItems: FACILITY_DB.allTransactions.length,
        message: 'all transactions list retrieved successfully',
        success: true,
    };
    return Response.json(response);
}
