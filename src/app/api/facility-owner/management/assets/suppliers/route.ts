import { FACILITY_OWNER_DB } from '@/data/facilityOwner';
import { getUrlParams } from '@/lib/utils';
import { ApiResponseWithPagination } from '@/types/types';
import { NextRequest } from 'next/server';

// Create
export async function POST(request: NextRequest) {
    const body = await request.json();
    const newSupplier = {
        id: body.id || Date.now().toString(),
        name: body.name,
        category: body.category,
        phoneNumber: body.phoneNumber,
        emailAddress: body.emailAddress,
        location: body.location,
        status: body.status || 'Active',
        action: 'View',
    };

    // Add to suppliers list
    FACILITY_OWNER_DB.suppliers.push(newSupplier);

    return Response.json({
        message: 'Supplier Created successfully',
        success: true,
        id: newSupplier.id,
    });
}

// Read
export async function GET(request: NextRequest) {
    const searchParams = request?.nextUrl?.searchParams;
    const id = searchParams.get('id');

    if (id) {
        const data = FACILITY_OWNER_DB.suppliersDetails.find(
            (supplier) => supplier.id === id,
        );

        return Response.json({
            data,
            message: 'Supplier details retrieved successfully',
            success: true,
        });
    } else {
        const { page, limit, filters, search } = getUrlParams(request);

        const filteredSuppliers = search
            ? FACILITY_OWNER_DB.suppliers.filter((supplier) =>
                  supplier.name.toLowerCase().startsWith(search.toLowerCase()),
              )
            : FACILITY_OWNER_DB.suppliers;

        let data = filteredSuppliers.slice((page - 1) * limit, page * limit);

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
            totalPages: Math.ceil(filteredSuppliers.length / limit),
            totalItems: filteredSuppliers.length,
            message: 'Filtered suppliers list retrieved successfully',
            success: true,
        };
        return Response.json(response);
    }
}

// Update
export async function PUT(request: NextRequest) {
    const body = await request.json();
    const index = FACILITY_OWNER_DB.suppliers.findIndex(
        (s) => s.id === body.id,
    );

    if (index !== -1) {
        FACILITY_OWNER_DB.suppliers[index] = {
            ...FACILITY_OWNER_DB.suppliers[index],
            name: body.name,
            category: body.category,
            phoneNumber: body.phoneNumber,
            emailAddress: body.emailAddress,
            location: body.location,
            status: body.status || 'Active',
            action: 'View',
        };
    }

    return Response.json({
        message: 'Supplier updated successfully',
        success: true,
        id: body.id,
    });
}

// Delete
export async function DELETE(request: NextRequest) {
    const body = await request.json();
    const index = FACILITY_OWNER_DB.suppliers.findIndex(
        (s) => s.id === body.id,
    );

    if (index !== -1) {
        FACILITY_OWNER_DB.suppliers.splice(index, 1);
    }

    return Response.json({
        message: 'Supplier deleted successfully',
        success: true,
        id: body.id,
    });
}
