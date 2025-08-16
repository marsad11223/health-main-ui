import { NextRequest, NextResponse } from 'next/server';

// POST
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const bank = body;

        return NextResponse.json(
            {
                message: 'Bank Added successfully',
                success: true,
                data: bank,
            },
            { status: 201 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error creating Bank',
                success: false,
                error: e.message,
            },
            { status: 500 },
        );
    }
}

// PUT
export async function PUT(req: NextRequest) {
    const body = await req.json();

    return Response.json({
        message: 'Bank updated successfully',
        success: true,
        idNumber: body,
    });
}

// Delete
export async function DELETE(request: NextRequest) {
    const body = await request.json();

    return Response.json({
        message: 'Bank deleted successfully',
        success: true,
        idNumber: body.idNumber,
    });
}
