import { NextResponse } from 'next/server';
import { MOH_DB } from '@/data/moh.db';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');

    if (id) {
        const device = MOH_DB.devices.find(
            (device) => device.id == parseInt(id),
        );
        if (!device) {
            return NextResponse.json(
                {
                    data: [],
                    currentPage: 1,
                    totalItems: 0,
                    totalPages: 1,
                    message: 'Device not found',
                    success: false,
                },
                { status: 404 },
            );
        }
        return NextResponse.json({
            data: [device],
            currentPage: 1,
            totalItems: 1,
            totalPages: 1,
            message: 'Device details retrieved successfully',
            success: true,
        });
    }

    let filteredDevices = [...MOH_DB.devices];

    if (status) {
        filteredDevices = filteredDevices.filter(
            (device) => device.status === status.toLowerCase(),
        );
    }

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedDevices = filteredDevices.slice(startIndex, endIndex);

    return NextResponse.json({
        data: paginatedDevices,
        currentPage: page,
        totalItems: filteredDevices.length,
        totalPages: Math.ceil(filteredDevices.length / limit),
        message: 'Devices retrieved successfully',
        success: true,
    });
}

export async function POST(request: Request) {
    const body = await request.json();
    // Find the highest existing ID and increment by 1
    const nextId =
        MOH_DB.devices.reduce((maxId, device) => {
            const currentId =
                typeof device.id === 'number' ? device.id : parseInt(device.id);
            return Math.max(maxId, currentId);
        }, 0) + 1;

    const newDevice = {
        id: nextId,
        ...body,
        facilityName: body.facilityName || 'Unassigned',
        status: 'Pending Assignment',
        dateAdded: new Date().toISOString(),
        workflowStatus: 'Pending',
    };

    MOH_DB.devices.push(newDevice);

    return NextResponse.json({
        data: newDevice,
        message: 'Device added successfully',
        success: true,
    });
}

export async function PUT(request: Request) {
    const body = await request.json();
    const { id } = body;

    const deviceIndex = MOH_DB.devices.findIndex((device) => device.id == id);

    if (deviceIndex === -1) {
        return NextResponse.json(
            { message: 'Device not found', success: false },
            { status: 404 },
        );
    }

    // update this in a database
    MOH_DB.devices[deviceIndex] = { ...MOH_DB.devices[deviceIndex], ...body };

    return NextResponse.json({
        data: MOH_DB.devices[deviceIndex],
        message: 'Device updated successfully',
        success: true,
    });
}

export async function DELETE(request: Request) {
    const body = await request.json();
    const { id } = body;

    const deviceIndex = MOH_DB.devices.findIndex((device) => device.id === id);

    if (deviceIndex === -1) {
        return NextResponse.json(
            { message: 'Device not found', success: false },
            { status: 404 },
        );
    }

    //  delete this from a database
    MOH_DB.devices.splice(deviceIndex, 1);

    return NextResponse.json({
        message: 'Device deleted successfully',
        success: true,
    });
}
