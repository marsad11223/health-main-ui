import { REGULATORS_DB } from '@/data/regulators.db';
import { format } from 'date-fns';
import { NextRequest, NextResponse } from 'next/server';

// TODO: NEED TO FIX THIS SIRANJOFU/AZEEM
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        /**
         * TODO: CALL API TO CREATE THE LICENSE REMINDER
         */

        REGULATORS_DB.notifications.unshift({
            date: format(new Date(), 'yyyy-MM-dd'),
            description: 'You have a new license reminder',
            title: 'License Renewal reminder',
            id: REGULATORS_DB.notifications.length + 1,
            link: '#',
        });

        return NextResponse.json(
            {
                data: body,
                message: 'Reminder created successfully',
                success: true,
            },
            { status: 200 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error creating reminder',
                error: e.message,
                success: false,
            },
            { status: 500 },
        );
    }

    return NextResponse.json(
        {
            data: 'body',
            message: 'Reminder created successfully',
            success: true,
        },
        { status: 200 },
    );
}
