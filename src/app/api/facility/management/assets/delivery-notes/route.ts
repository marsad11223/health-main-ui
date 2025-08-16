import { NextResponse } from 'next/server';
import { FACILITY_DB } from '@/data/facility.db';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search') || '';

    if (id) {
        const deliveryNote = FACILITY_DB.deliveryNotes.find(
            (note) => note.id === id,
        );
        if (!deliveryNote) {
            return NextResponse.json(
                { message: 'Delivery note not found' },
                { status: 404 },
            );
        }
        return NextResponse.json({
            data: deliveryNote,
            message: 'Delivery note retrieved successfully',
        });
    }

    let filteredNotes = [...FACILITY_DB.deliveryNotes];

    if (search) {
        filteredNotes = filteredNotes.filter(
            (note) =>
                note.id.toLowerCase().includes(search.toLowerCase()) ||
                note.county.toLowerCase().includes(search.toLowerCase()) ||
                note.items.some((item) =>
                    item.itemName.toLowerCase().includes(search.toLowerCase()),
                ),
        );
    }

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedNotes = filteredNotes.slice(startIndex, endIndex);

    return NextResponse.json({
        data: paginatedNotes,
        message: 'Delivery notes retrieved successfully',
        pagination: {
            total: filteredNotes.length,
            page,
            limit,
            totalPages: Math.ceil(filteredNotes.length / limit),
        },
    });
}

export async function POST(request: Request) {
    const body = await request.json();

    if (body.DeliveryNote) {
        // Verify delivery note
        return NextResponse.json({
            data: body.DeliveryNote,
            message: 'Delivery note verified successfully',
        });
    }

    // Create new delivery note
    const newDeliveryNote = {
        id: `DN-${Date.now()}`,
        ...body,
    };

    return NextResponse.json({
        data: newDeliveryNote,
        message: 'Delivery note created successfully',
    });
}

export async function PUT(request: Request) {
    const body = await request.json();
    const { id } = body;

    const deliveryNoteIndex = FACILITY_DB.deliveryNotes.findIndex(
        (note) => note.id === id,
    );

    if (deliveryNoteIndex === -1) {
        return NextResponse.json(
            { message: 'Delivery note not found' },
            { status: 404 },
        );
    }

    return NextResponse.json({
        data: body,
        message: 'Delivery note updated successfully',
    });
}

export async function DELETE(request: Request) {
    const body = await request.json();
    const { id } = body;

    const deliveryNoteIndex = FACILITY_DB.deliveryNotes.findIndex(
        (note) => note.id === id,
    );

    if (deliveryNoteIndex === -1) {
        return NextResponse.json(
            { message: 'Delivery note not found' },
            { status: 404 },
        );
    }

    return NextResponse.json({
        message: 'Delivery note deleted successfully',
    });
}
