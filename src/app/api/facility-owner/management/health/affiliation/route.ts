import { FACILITY_OWNER_DB } from '@/data/facilityOwner';
import { getUrlParams } from '@/lib/utils';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
    const searchParams = request?.nextUrl?.searchParams;
    const idNumber = searchParams.get('idNumber');
    if (idNumber) {
        return Response.json({
            data: {
                ...FACILITY_OWNER_DB.affiliationRecords,
                idNumber: idNumber,
            },
            message: 'Affiliation details retrieved successfully',
            success: true,
        });
    } else {
        const { page, limit, filters, search } = getUrlParams(request);

        const filteredAffiliations = search
            ? FACILITY_OWNER_DB.affiliationRecords.filter((affiliation) =>
                  affiliation.licenseNumber
                      .toLowerCase()
                      .startsWith(search.toLowerCase()),
              )
            : FACILITY_OWNER_DB.affiliationRecords;

        let data = filteredAffiliations.slice((page - 1) * limit, page * limit);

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
            totalPages: Math.ceil(filteredAffiliations.length / limit),
            totalItems: filteredAffiliations.length,
            message: 'Filtered affiliation list retrieved successfully',
            success: true,
        };
        return Response.json(response);
    }
}
