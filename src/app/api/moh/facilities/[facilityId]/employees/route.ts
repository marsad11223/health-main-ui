import { MOH_DB } from '@/data/moh.db';
import { getUrlParams } from '@/lib/utils';
import { NextRequest, NextResponse } from 'next/server';

async function getFacilityById(id: number) {
    if (!id) {
        throw new Error('ID parameter is required');
    }

    const facility = MOH_DB.facilities.find(
        (facility) => Number(facility.id) === Number(id),
    );

    if (!facility) {
        throw new Error(`Facility with ID ${id} not found`);
    }

    return facility;
}

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ facilityId: number }> },
) {
    try {
        const facilityId = (await params).facilityId;

        const facility = await getFacilityById(facilityId);

        const { page, limit, search, filters } = getUrlParams(req);

        if (page < 1 || limit < 1) {
            return NextResponse.json(
                { message: 'Invalid page params', success: false },
                { status: 400 },
            );
        }
        let data = Array.from(MOH_DB.employees).filter(
            (x) => Number(x.facilityId) === Number(facility.id),
        );

        if (search) {
            const lowerCaseSearch = search.toLowerCase();
            data = data.filter(
                (x) =>
                    x.fullName.toLowerCase().includes(lowerCaseSearch) ||
                    x.category.toLowerCase().includes(lowerCaseSearch) ||
                    x.categoryOfPractice
                        .toLowerCase()
                        .includes(lowerCaseSearch) ||
                    x.emailAddress.toLowerCase().includes(lowerCaseSearch) ||
                    x.phoneNumber.toLowerCase().includes(lowerCaseSearch) ||
                    x.role.toLowerCase().includes(lowerCaseSearch) ||
                    x.idNumber.toLowerCase().includes(lowerCaseSearch),
            );
        }

        if (filters) {
            console.log('skdjksdjksjd');

            for (const [key, values] of Object.entries(filters)) {
                data = data.filter((employee) =>
                    values.includes(
                        (
                            employee[key as keyof typeof employee] ?? ''
                        ).toString(),
                    ),
                );
            }
        }

        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;

        const employees = data;
        const pagedEmployees = data.slice(startIndex, endIndex);

        const totalItems = employees.length;
        const totalPages = Math.ceil(totalItems / limit);

        return NextResponse.json({
            data: pagedEmployees,
            currentPage: page,
            totalPages,
            totalItems,
            success: true,
            message: 'Success',
        });
    } catch (e: any) {
        const status = e?.response?.status ?? 500;
        const errorData = e?.response?.data ?? { error: e.message };
        return NextResponse.json(
            {
                ...errorData,
                message: 'Failed to fetch employees',
                success: false,
            },
            {
                status,
            },
        );
    }
}

export async function POST(
    req: NextRequest,
    { params }: { params: Promise<{ facilityId: number }> },
) {
    try {
        const facilityId = (await params).facilityId;

        await getFacilityById(facilityId);

        const body = await req.json();

        if (!body.fullName || !body.phoneNumber || !body.idNumber) {
            return NextResponse.json(
                {
                    success: false,
                    message:
                        'Missing required fields: full name, phone, id number',
                },
                { status: 400 },
            );
        }

        const newEmployee = {
            id: MOH_DB.employees.length
                ? MOH_DB.employees[MOH_DB.employees.length - 1].id + 1
                : 1,
            ...body,
            facilityId: Number(facilityId),
        };

        MOH_DB.employees.push(newEmployee);

        return NextResponse.json(
            {
                success: true,
                message: 'Employee created successfully',
                data: newEmployee,
            },
            { status: 201 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                success: false,
                message: 'Error creating employee',
                error: e.message,
            },
            { status: 500 },
        );
    }
}
