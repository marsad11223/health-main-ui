import { FACILITY_DB } from '@/data/facility.db';
import { NextResponse } from 'next/server';

// Read
export async function GET() {
    const transactions = FACILITY_DB.afyapay_settings;

    return NextResponse.json({
        data: transactions,
        message: 'AfyaPay dashboard data retrieved successfully',
        success: true,
    });
}
