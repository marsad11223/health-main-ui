import { MOH_DB } from '@/data/moh.db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
    _req: NextRequest,
    { params }: { params: Promise<{ facilityId: number }> },
) {
    try {
        const id = (await params).facilityId;

        if (!id) {
            return NextResponse.json(
                { message: 'ID parameter is required', success: false },
                { status: 400 },
            );
        }

        const facility = MOH_DB.facilities.find(
            (facility) => Number(facility.id) === Number(id),
        );

        if (!facility) {
            return NextResponse.json(
                { message: `Facility with ID ${id} not found`, success: false },
                { status: 404 },
            );
        }

        return NextResponse.json({ data: facility });
    } catch (e: any) {
        const status = e?.response?.status ?? 500;
        const errorData = e?.response?.data ?? { error: e.message };
        return NextResponse.json(
            {
                ...errorData,
                success: false,
                message: 'Failed to fetch facility',
            },
            { status },
        );
    }
}

export async function PUT(
    req: NextRequest,
    { params }: { params: Promise<{ facilityId: number }> },
) {
    try {
        const body = await req.json();
        const id = (await params).facilityId;

        if (!id) {
            return NextResponse.json(
                {
                    message:
                        'ID parameter is required for updating an facility',
                    success: false,
                },
                { status: 400 },
            );
        }

        const facility = MOH_DB.facilities.find(
            (facility) => Number(facility.id) === Number(id),
        );

        if (!facility) {
            return NextResponse.json(
                { message: `Facility with ID ${id} not found`, success: false },
                { status: 404 },
            );
        }

        Object.assign(facility, { ...body, id });

        return NextResponse.json(
            {
                message: 'Facility updated successfully',
                data: facility,
                success: true,
            },
            { status: 200 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error updating facility',
                error: e.message,
                success: false,
            },
            { status: 500 },
        );
    }
}

export async function DELETE(
    _req: NextRequest,
    { params }: { params: Promise<{ facilityId: number }> },
) {
    try {
        const id = (await params).facilityId;

        if (!id) {
            return NextResponse.json(
                {
                    message:
                        'ID parameter is required for deleting an facility',
                },
                { status: 400 },
            );
        }

        const facilityIndex = MOH_DB.facilities.findIndex(
            (facility) => Number(facility.id) === Number(id),
        );

        if (facilityIndex === -1) {
            return NextResponse.json(
                { message: `Facility with ID ${id} not found`, success: false },
                { status: 404 },
            );
        }

        const deletedFacility = MOH_DB.facilities.splice(facilityIndex, 1);

        return NextResponse.json(
            {
                success: true,
                message: 'Facility deleted successfully',
                data: deletedFacility[0],
            },
            { status: 200 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error deleting facility',
                error: e.message,
                success: false,
            },
            { status: 500 },
        );
    }
}
