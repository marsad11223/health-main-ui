import { FACILITY_OWNER_DB } from '@/data/facilityOwner';
import { getUrlParams } from '@/lib/utils';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
    try {
        const { id, page, limit, filters, search, currentTab } =
            getUrlParams(req);

        if (page < 1 || limit < 1) {
            return NextResponse.json(
                { message: 'Invalid page params', success: false },
                { status: 400 },
            );
        }

        if (id) {
            let asset = FACILITY_OWNER_DB.assetDetails.find(
                (asset) => asset.id === id,
            );

            const assetDetails = FACILITY_OWNER_DB.assetDetails.find(
                (asset) => asset.id === id,
            );

            const assetBase = FACILITY_OWNER_DB.assets.find((a) => a.id === id);

            if (!assetDetails || !assetBase) {
                return NextResponse.json(
                    { message: 'Asset not found', success: false },
                    { status: 404 },
                );
            }

            asset = {
                ...assetDetails,
                ...assetBase,
            };

            if (asset) {
                return NextResponse.json({
                    data: asset,
                    message: 'Success',
                    success: true,
                });
            } else {
                return NextResponse.json(
                    { message: 'Asset not found', success: false },
                    { status: 404 },
                );
            }
        }

        let data = Array.from(FACILITY_OWNER_DB.assets);

        // Prepare stats counts from the full dataset (before filtering by tab)
        const totalAssets = data.length;
        const assignedAssets = data.filter(
            (asset) => asset.status.toLowerCase() === 'assigned',
        ).length;
        const availableAssets = data.filter(
            (asset) => asset.status.toLowerCase() === 'unassigned',
        ).length;

        if (search) {
            const lowerCaseSearch = search.toLowerCase();
            data = data.filter(
                (x) =>
                    x.equipmentName.toLowerCase().includes(lowerCaseSearch) ||
                    x.model.toLowerCase().includes(lowerCaseSearch) ||
                    x.serialNumber.toLowerCase().includes(lowerCaseSearch),
            );
        }

        if (filters) {
            for (const [key, values] of Object.entries(filters)) {
                data = data.filter((asset) =>
                    values.includes(
                        asset[key as keyof typeof asset].toString(),
                    ),
                );
            }
        }

        if (currentTab === 'available_assets') {
            data = data.filter(
                (asset) => asset.status.toLowerCase() === 'unassigned',
            );
        } else if (currentTab === 'assigned_assets') {
            data = data.filter(
                (asset) => asset.status.toLowerCase() === 'assigned',
            );
        }

        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;

        const paginatedAssets = data.slice(startIndex, endIndex);

        const totalItems = data.length;
        const totalPages = Math.ceil(totalItems / limit);

        return NextResponse.json({
            data: paginatedAssets,
            currentPage: page,
            message: 'Success',
            success: true,
            totalPages,
            totalItems,
            stats: {
                totalAssets,
                assignedAssets,
                availableAssets,
            },
        });
    } catch (e: any) {
        const status = e?.response?.status ?? 500;
        const errorData = e?.response?.data ?? { error: e.message };
        return NextResponse.json(
            { ...errorData, message: 'Failed to fetch assets', success: false },
            {
                status,
            },
        );
    }
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const newAsset = {
            id: FACILITY_OWNER_DB.assets.length + 1,
            ...body,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        return NextResponse.json(
            {
                message: 'Asset created successfully',
                success: true,
                data: newAsset,
            },
            { status: 201 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error creating asset',
                success: false,
                error: e.message,
            },
            { status: 500 },
        );
    }
}

export async function PUT(req: NextRequest) {
    try {
        const body = await req.json();

        console.log(body);

        return NextResponse.json(
            {
                message: 'Asset updated successfully',
                success: true,
            },
            { status: 200 },
        );
    } catch (e: any) {
        return NextResponse.json(
            { message: e?.message, success: false },
            { status: 500 },
        );
    }
}

export async function DELETE() {
    try {
        return NextResponse.json(
            {
                message: 'Deleted successfully',
                success: true,
            },
            { status: 201 },
        );
    } catch (e: any) {
        return NextResponse.json(
            { message: e?.message, success: false },
            { status: 500 },
        );
    }
}
