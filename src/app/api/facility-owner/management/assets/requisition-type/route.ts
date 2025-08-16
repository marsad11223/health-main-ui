import { FACILITY_OWNER_DB } from '@/data/facilityOwner';
import { getUrlParams } from '@/lib/utils';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

// Create Requisition Type
export async function POST(request: NextRequest) {
    const body = await request.json();

    const newRequisition = {
        id: `req-${FACILITY_OWNER_DB.requisitionTypes.length + 1}`.padStart(
            7,
            '0',
        ),
        ...body,
    };

    FACILITY_OWNER_DB.requisitionTypes.push(newRequisition);

    return Response.json({
        message: 'Requisition type created successfully',
        success: true,
        data: newRequisition,
    });
}

// Read Requisition Types
export async function GET(request: NextRequest) {
    const searchParams = request?.nextUrl?.searchParams;
    const id = searchParams.get('id');

    if (id) {
        const data = FACILITY_OWNER_DB.requisitionTypes.find(
            (req) => req.id === id,
        );

        return Response.json({
            data,
            message: 'Requisition type details retrieved successfully',
            success: true,
        });
    } else {
        const { page, limit, filters, search } = getUrlParams(request);

        const filtered = search
            ? FACILITY_OWNER_DB.requisitionTypes.filter((req) =>
                  req.name.toLowerCase().includes(search.toLowerCase()),
              )
            : FACILITY_OWNER_DB.requisitionTypes;

        let data = filtered.slice((page - 1) * limit, page * limit);

        if (filters) {
            for (const [key, values] of Object.entries(filters)) {
                data = data.filter((item) =>
                    values.includes(item[key as keyof typeof item]?.toString()),
                );
            }
        }

        const response: ApiResponseWithPagination<any> = {
            data,
            currentPage: page,
            totalPages: Math.ceil(filtered.length / limit),
            totalItems: filtered.length,
            message: 'Requisition types retrieved successfully',
            success: true,
        };

        return Response.json(response);
    }
}

// Update Requisition Type
export async function PUT(request: NextRequest) {
    const body = await request.json();
    const index = FACILITY_OWNER_DB.requisitionTypes.findIndex(
        (req) => req.id === body.id,
    );

    if (index !== -1) {
        FACILITY_OWNER_DB.requisitionTypes[index] = {
            ...FACILITY_OWNER_DB.requisitionTypes[index],
            ...body,
        };

        return Response.json({
            message: 'Requisition type updated successfully',
            success: true,
            data: FACILITY_OWNER_DB.requisitionTypes[index],
        });
    } else {
        return Response.json(
            {
                message: 'Requisition type not found',
                success: false,
            },
            { status: 404 },
        );
    }
}

// Delete Requisition Type
export async function DELETE(request: NextRequest) {
    const body = await request.json();
    const index = FACILITY_OWNER_DB.requisitionTypes.findIndex(
        (req) => req.id === body.id,
    );

    if (index !== -1) {
        FACILITY_OWNER_DB.requisitionTypes.splice(index, 1);

        return Response.json({
            message: 'Requisition type deleted successfully',
            success: true,
        });
    } else {
        return Response.json(
            {
                message: 'Requisition type not found',
                success: false,
            },
            { status: 404 },
        );
    }
}
