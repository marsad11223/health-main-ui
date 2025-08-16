import { NextResponse } from 'next/server';
import { MOH_DB } from '@/data/moh.db';
import api from '@/app/api/proxy/axios-instance';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '10');
        const filter = searchParams.get('filter') || 'all';
        const search = searchParams.get('search') || '';

        // Call external API
        const response = await api.get(
            `/v1/device-requisitions-fetch-delivery-notes?search=${encodeURIComponent(search)}&page=${page}&limit=${limit}&filter=${filter}`,
        );

        if (response.data.status === 'success') {
            // Map the response to the expected frontend format
            const notes = (response.data.data || []).map((note: any) => ({
                id: note.note_id,
                dateOfDispatch: note.date_of_dispatch,
                county: note.county,
                status: note.status,
                totalItems: note.total_items,
            }));
            const pagination = response.data.pagination || {};
            return NextResponse.json({
                data: notes,
                currentPage: pagination.current_page || 1,
                totalItems: pagination.total_count || notes.length,
                totalPages: pagination.total_pages || 1,
                message: 'Delivery notes retrieved successfully',
                success: true,
            });
        }

        // Fallback for other success responses (legacy format)
        return NextResponse.json(
            {
                data: [],
                currentPage: 1,
                totalItems: 0,
                totalPages: 1,
                message: 'No delivery notes found',
                success: false,
            },
            { status: 200 },
        );
    } catch (error: any) {
        const status = error.response?.status || 500;
        const message = error.response?.data?.message || 'Something went wrong';
        return NextResponse.json(
            {
                status: 'error',
                message,
            },
            { status },
        );
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        if (body.DeliveryNote) {
            // Verify delivery note
            return NextResponse.json({
                data: body.DeliveryNote,
                message: 'Delivery note verified successfully',
            });
        }

        // Transform the payload to match the new structure
        const transformedPayload = {
            po_id: body.po_id || 'PUR-ORD-202501', // Static PO ID for now
            is_draft: body.is_draft || 0,
            items: body.items || [],
        };

        // Call external API
        const response = await api.post(
            '/v1/device-requisitions-create-delivery-note',
            transformedPayload,
        );

        // Handle success response from external API
        if (response.data.status === 'success') {
            return NextResponse.json(
                {
                    status: 'success',
                    message:
                        response.data.message ||
                        'Delivery note created successfully',
                    data: response.data.data || response.data,
                    status_code: response.data.status_code || 201,
                },
                { status: response.data.status_code || 201 },
            );
        }

        // Fallback for other success responses (legacy format)
        return NextResponse.json(
            {
                status: 'success',
                message: 'Delivery note created successfully',
                data: response.data,
                status_code: 201,
            },
            { status: 201 },
        );
    } catch (error: any) {
        const status = error.response?.status || 500;
        const message = error.response?.data?.message || 'Something went wrong';
        return NextResponse.json(
            {
                status: 'error',
                message,
            },
            { status },
        );
    }
}

export async function PUT(request: Request) {
    const body = await request.json();
    const { id } = body;

    const deliveryNoteIndex = MOH_DB.deliveryNotes.findIndex(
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

    const deliveryNoteIndex = MOH_DB.deliveryNotes.findIndex(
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
