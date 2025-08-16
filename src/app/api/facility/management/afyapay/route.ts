import { FACILITY_DB } from '@/data/facility.db';
import { ApiResponse } from '@/types/types';
import { NextRequest } from 'next/server';

// Read
export async function GET() {
    const transactions = FACILITY_DB.transactions.slice(0, 10);

    const response: ApiResponse<any> = {
        data: {
            transactions: transactions,
            dashboard: FACILITY_DB.afyaPayDashboard,
        },
        message: 'AfyaPay dashboard data retrieved successfully',
        success: true,
    };
    return Response.json(response);
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    console.log('body:', body);

    return Response.json({
        message: 'Topup added successfully',
        success: true,
    });
}
