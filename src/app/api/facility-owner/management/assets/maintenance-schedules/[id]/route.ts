// At the top of the file, import the array from the main route file if possible, or duplicate for demo
import { NextRequest, NextResponse } from 'next/server';

// If in the same module scope, you can import or share the array
// For demo, you can just use the same array as above
declare let maintenanceSchedulesData: any[];

export async function DELETE(
    _req: NextRequest,
    context: { params: Promise<{ id: string }> },
) {
    try {
        const scheduleId = (await context.params).id;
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
