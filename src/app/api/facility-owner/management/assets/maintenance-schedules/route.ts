import { ApiResponseWithPagination, MaintenanceSchedule } from '@/types/types';
import { NextRequest, NextResponse } from 'next/server';

// In-memory data array for demo purposes
const maintenanceSchedulesData: any[] = [
    {
        serialNumber: '1234567',
        scheduleId: 'MS001',
        assetName: 'X-Ray Machine',
        assetCategory: 'Equipment',
        assetType: 'Radiology',
        maintenanceType: 'Preventive',
        frequency: 'Monthly',
        notificationReminder: '7 days before',
        notes: 'Check calibration.',
        createdAt: new Date().toISOString(),
    },
    {
        serialNumber: '2384957125',
        scheduleId: 'MS002',
        assetName: 'Ultrasound Machine',
        assetCategory: 'Equipment',
        assetType: 'Imaging',
        maintenanceType: 'Routine',
        frequency: 'Quarterly',
        notificationReminder: '2 days before',
        notes: '',
        createdAt: new Date().toISOString(),
    },
];

export async function GET(req: NextRequest) {
    const searchParams = req?.nextUrl?.searchParams;
    const page = Number(searchParams.get('page')) || 1;
    const limit = Number(searchParams.get('limit')) || 50;
    const search = searchParams.get('search') || '';

    let maintenanceSchedules = maintenanceSchedulesData;

    let totalItems = maintenanceSchedules.length;
    if (search) {
        maintenanceSchedules = maintenanceSchedules.filter((schedule: any) =>
            schedule.assetName?.toLowerCase().includes(search.toLowerCase()),
        );
        totalItems = maintenanceSchedules.length;
    }
    maintenanceSchedules = maintenanceSchedules.slice(
        (page - 1) * limit,
        page * limit,
    );

    const response: ApiResponseWithPagination<MaintenanceSchedule> = {
        data: maintenanceSchedules,
        currentPage: page,
        totalPages: Math.ceil(totalItems / limit),
        totalItems,
        message: 'This is the maintenance schedules route',
        success: true,
    };
    return NextResponse.json(response);
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        // Generate a new scheduleId
        const lastSchedule =
            maintenanceSchedulesData[maintenanceSchedulesData.length - 1];
        const lastId = lastSchedule
            ? parseInt(lastSchedule.scheduleId?.slice(2) || '0')
            : 0;
        const newScheduleId = `MS${String(lastId + 1).padStart(3, '0')}`;

        const newSchedule = {
            ...body,
            scheduleId: newScheduleId,
            createdAt: new Date().toISOString(),
        };

        maintenanceSchedulesData.push(newSchedule);

        return NextResponse.json(
            {
                message: 'Maintenance Schedule created successfully',
                success: true,
                data: newSchedule,
            },
            { status: 201 },
        );
    } catch (error) {
        return NextResponse.json(
            {
                message: 'Failed to create maintenance schedule',
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            },
            { status: 500 },
        );
    }
}

export async function PUT(req: NextRequest) {
    try {
        const body = await req.json();

        const scheduleIndex = maintenanceSchedulesData.findIndex(
            (schedule: any) => schedule.scheduleId === body.scheduleId,
        );

        if (scheduleIndex === -1) {
            return NextResponse.json(
                {
                    message: `Maintenance Schedule with ID ${body.scheduleId} not found`,
                    success: false,
                },
                { status: 404 },
            );
        }

        maintenanceSchedulesData[scheduleIndex] = {
            ...maintenanceSchedulesData[scheduleIndex],
            ...body,
            updatedAt: new Date().toISOString(),
        };

        return NextResponse.json(
            {
                message: 'Maintenance Schedule updated successfully',
                success: true,
                data: maintenanceSchedulesData[scheduleIndex],
            },
            { status: 200 },
        );
    } catch (error) {
        return NextResponse.json(
            {
                message: 'Failed to update maintenance schedule',
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            },
            { status: 500 },
        );
    }
}

// DELETE by id: /api/facility-owner/management/assets/maintenance-schedules?id=MS001
export async function DELETE(req: NextRequest) {
    try {
        const searchParams = req.nextUrl.searchParams;
        const scheduleId = searchParams.get('id');
        if (!scheduleId) {
            return NextResponse.json(
                {
                    message: 'Schedule ID is required',
                    success: false,
                },
                { status: 400 },
            );
        }

        const scheduleIndex = maintenanceSchedulesData.findIndex(
            (schedule: any) => schedule.scheduleId === scheduleId,
        );

        if (scheduleIndex === -1) {
            return NextResponse.json(
                {
                    message: `Maintenance schedule with ID ${scheduleId} is not found `,
                    success: false,
                },
                { status: 400 },
            );
        }

        maintenanceSchedulesData.splice(scheduleIndex, 1);

        return NextResponse.json(
            {
                message: 'Maintenance schedule deleted successfully',
                success: true,
            },
            { status: 200 },
        );
    } catch (error) {
        console.error('Error in DELETE request:', error);
        return NextResponse.json(
            {
                message: 'Failed to delete maintenance schedule',
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            },
            { status: 500 },
        );
    }
}
