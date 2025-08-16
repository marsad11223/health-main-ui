import { FACILITY_DB } from '@/data/facility.db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
    _req: NextRequest,
    { params }: { params: Promise<{ id: number }> },
) {
    try {
        const id = (await params).id;

        if (!id) {
            return NextResponse.json(
                {
                    message: 'ID parameter is required for updating an shift',
                    success: false,
                },

                { status: 400 },
            );
        }

        const shift = FACILITY_DB.shifts.find(
            (shift) => Number(shift.id) === Number(id),
        );

        if (!shift) {
            return NextResponse.json(
                {
                    message: `Shift with ID ${id} not found`,
                    success: false,
                },

                { status: 404 },
            );
        }

        return NextResponse.json({ data: shift, message: 'ok', success: true });
    } catch (e: any) {
        const status = e?.response?.status ?? 500;
        const errorData = e?.response?.data ?? { error: e.message };

        return NextResponse.json(
            {
                ...errorData,
                message: 'Failed to fetch shift',
                success: false,
            },
            {
                status,
            },
        );
    }
}

export async function PUT(
    req: NextRequest,
    { params }: { params: Promise<{ id: number }> },
) {
    try {
        const body = await req.json();
        const id = (await params).id;

        if (!id) {
            return NextResponse.json(
                {
                    message: 'ID parameter is required for updating an shift',
                    success: false,
                },
                { status: 400 },
            );
        }

        const shift = FACILITY_DB.shifts.find(
            (shift) => Number(shift.id) === Number(id),
        );

        if (!shift) {
            return NextResponse.json(
                {
                    message: `Shift with ID ${id} not found`,
                    success: false,
                },
                { status: 404 },
            );
        }

        Object.assign(shift, { ...body, id });

        return NextResponse.json(
            {
                message: 'Shift updated successfully',
                data: shift,
                success: true,
            },
            { status: 200 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error updating shift',
                error: e.message,
                success: false,
            },
            { status: 500 },
        );
    }
}

export async function DELETE(
    _req: NextRequest,
    { params }: { params: Promise<{ id: number }> },
) {
    try {
        const id = (await params).id;

        if (!id) {
            return NextResponse.json(
                {
                    message: 'ID parameter is required for delete an shift',
                    success: false,
                },

                { status: 400 },
            );
        }

        const shiftIndex = FACILITY_DB.shifts.findIndex(
            (shift) => Number(shift.id) === Number(id),
        );

        if (shiftIndex === -1) {
            return NextResponse.json(
                {
                    message: `Shift with ID ${id} not found`,
                    success: false,
                },

                { status: 404 },
            );
        }

        const deletedShift = FACILITY_DB.shifts.splice(shiftIndex, 1);

        return NextResponse.json(
            {
                message: 'Shift deleted successfully',
                data: deletedShift[0],
                success: true,
            },
            { status: 200 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error updating shift',
                error: e.message,
                success: false,
            },

            { status: 500 },
        );
    }
}
