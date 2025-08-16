import { MOH_DB } from '@/data/moh.db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
    _req: NextRequest,
    { params }: { params: Promise<{ facilityId: number; employeeId: number }> },
) {
    try {
        const facilityId = (await params).facilityId;

        const employeeId = (await params).employeeId;
        if (!(facilityId && employeeId)) {
            return NextResponse.json(
                {
                    message: 'Facility id and employee id are required',
                    success: false,
                },
                { status: 400 },
            );
        }

        const employee = MOH_DB.employees.find(
            (employee) =>
                Number(employee.id) === Number(employeeId) &&
                Number(employee.facilityId) === Number(facilityId),
        );

        if (!employee) {
            return NextResponse.json(
                {
                    message: `Employee with ID ${employeeId} - ${facilityId} not found`,
                    success: false,
                },
                { status: 404 },
            );
        }

        return NextResponse.json({ data: employee });
    } catch (e: any) {
        const status = e?.response?.status ?? 500;
        const errorData = e?.response?.data ?? { error: e.message };
        return NextResponse.json(
            {
                ...errorData,
                success: false,
                message: 'Failed to fetch employee',
            },
            { status },
        );
    }
}

export async function PUT(
    req: NextRequest,
    { params }: { params: Promise<{ facilityId: number; employeeId: number }> },
) {
    try {
        const body = await req.json();
        const facilityId = (await params).facilityId;

        const employeeId = (await params).employeeId;
        if (!(facilityId && employeeId)) {
            return NextResponse.json(
                {
                    message: 'Facility id and employee id are required',
                    success: false,
                },
                { status: 400 },
            );
        }

        const employee = MOH_DB.employees.find(
            (employee) =>
                Number(employee.id) === Number(employeeId) &&
                Number(employee.facilityId) === Number(facilityId),
        );

        if (!employee) {
            return NextResponse.json(
                {
                    message: `Employee with ID ${employeeId} not found`,
                    success: false,
                },
                { status: 404 },
            );
        }

        Object.assign(employee, {
            ...body,
            id: Number(employeeId),
            facilityId: Number(facilityId),
        });

        return NextResponse.json(
            {
                message: 'Employee updated successfully',
                data: employee,
                success: true,
            },
            { status: 200 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error updating employee',
                error: e.message,
                success: false,
            },
            { status: 500 },
        );
    }
}

export async function DELETE(
    _req: NextRequest,
    { params }: { params: Promise<{ facilityId: number; employeeId: number }> },
) {
    try {
        const facilityId = (await params).facilityId;

        const employeeId = (await params).employeeId;
        if (!(facilityId && employeeId)) {
            return NextResponse.json(
                {
                    message: 'Facility id and employee id are required',
                    success: false,
                },
                { status: 400 },
            );
        }

        const employeeIndex = MOH_DB.employees.findIndex(
            (employee) =>
                Number(employee.id) === Number(employeeId) &&
                Number(employee.facilityId) === Number(facilityId),
        );

        if (employeeIndex === -1) {
            return NextResponse.json(
                {
                    message: `Employee with ID ${employeeId} not found`,
                    success: false,
                },
                { status: 404 },
            );
        }

        const deletedEmployee = MOH_DB.employees.splice(employeeIndex, 1);

        return NextResponse.json(
            {
                success: true,
                message: 'Employee deleted successfully',
                data: deletedEmployee[0],
            },
            { status: 200 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error deleting employee',
                error: e.message,
                success: false,
            },
            { status: 500 },
        );
    }
}
