import { FACILITY_DB } from '@/data/facility.db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
    _req: NextRequest,
    { params }: { params: Promise<{ id: number }> },
) {
    try {
        const { id } = await params;

        if (!id) {
            return NextResponse.json(
                {
                    message: 'ID parameter is required for updating an asset',
                    success: false,
                },
                { status: 400 },
            );
        }

        const asset = FACILITY_DB.assets.find(
            (asset) => Number(asset.id) === Number(id),
        );

        if (!asset) {
            return NextResponse.json(
                {
                    message: `Asset with ID ${id} not found`,
                    success: false,
                },
                { status: 404 },
            );
        }

        return NextResponse.json(
            { data: asset, message: 'ok', success: true },
            { status: 200 },
        );
    } catch (e: any) {
        const status = e?.response?.status ?? 500;
        const errorData = e?.response?.data ?? { error: e.message };
        return NextResponse.json(
            { ...errorData, message: 'Failed to fetch asset', success: false },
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
                    message: 'ID parameter is required for updating an asset',
                    success: false,
                },
                { status: 400 },
            );
        }

        const asset = FACILITY_DB.assets.find(
            (asset) => Number(asset.id) === Number(id),
        );

        if (!asset) {
            return NextResponse.json(
                {
                    message: `Asset with ID ${id} not found`,
                    success: false,
                },
                { status: 404 },
            );
        }

        Object.assign(asset, { ...body, id });

        return NextResponse.json(
            {
                message: 'Asset updated successfully',
                data: asset,
                success: true,
            },
            { status: 200 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error updating asset',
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
                    message: 'ID parameter is required for delete an asset',
                    success: false,
                },

                { status: 400 },
            );
        }

        const assetIndex = FACILITY_DB.assets.findIndex(
            (asset) => Number(asset.id) === Number(id),
        );

        if (assetIndex === -1) {
            return NextResponse.json(
                {
                    message: `Asset with ID ${id} not found`,
                    success: false,
                },

                { status: 404 },
            );
        }

        const deletedAsset = FACILITY_DB.assets.splice(assetIndex, 1);

        return NextResponse.json(
            {
                message: 'Asset deleted successfully',
                data: deletedAsset[0],
                success: true,
            },
            { status: 200 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error updating asset',
                error: e.message,
                success: false,
            },

            { status: 500 },
        );
    }
}
