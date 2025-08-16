import { FINANCIAL_DATA } from '@/data/facilityOwner';
import { getUrlParams } from '@/lib/utils';
import { ApiResponseWithPagination, FinancialDataTypes } from '@/types/types';
import { NextRequest, NextResponse } from 'next/server';

// Read
export async function GET(req: NextRequest) {
    try {
        const { page, limit, currentTab, filters, search } = getUrlParams(req);

        // Map tab names to the correct dataset
        const tabMapping: Record<string, any[]> = FINANCIAL_DATA;

        // TODO: Update with correct data type
        // if (id) {
        //     // Fetch a single item by ID
        //     const item = REGULATOR_DATA?.[currentTab as number]
        //         ?.flat()
        //         .find((item) => item.id === id); // Ensure the data structure has `id` and `facilityType`

        //     if (!item) {
        //         return Response.json(
        //             { message: 'Item not found', success: false },
        //             { status: 404 },
        //         );
        //     }

        //     return Response.json({
        //         message: 'Item fetched successfully',
        //         success: true,
        //         data: item,
        //     });
        // }

        let data = (tabMapping[currentTab] as FinancialDataTypes[]) || [];

        // TODO
        if (search) {
            data = data.filter((item) => {
                const name =
                    item.facilityName || item.bankName || item.invoiceNumber;
                return name.toLowerCase().includes(search.toLowerCase());
            });
        }

        if (filters) {
            for (const [key, values] of Object.entries(filters)) {
                data = data.filter((employee) => {
                    const value = (employee as any)[key];
                    return values.includes((value ?? '').toString());
                });
            }
        }

        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;

        const pagedData = data.slice(startIndex, endIndex);

        const totalItems = data.length;
        const totalPages = Math.ceil(totalItems / limit);

        // TODO: Update with correct data type
        const response: ApiResponseWithPagination<any> = {
            data: pagedData || [],
            currentPage: page,
            totalPages,
            totalItems,
            message: 'Professional routes are added',
            success: true,
        };
        return NextResponse.json(response);
    } catch (error: any) {
        return NextResponse.json({ message: error.message, success: false });
    }
}
