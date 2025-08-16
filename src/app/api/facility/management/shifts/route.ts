import { ApiResponseWithPagination } from '@/types/types';
import {
    endOfDay,
    endOfMonth,
    endOfWeek,
    isWithinInterval,
    startOfDay,
    startOfMonth,
    startOfWeek,
} from 'date-fns';
import { NextRequest, NextResponse } from 'next/server';
import * as fs from 'fs';
import path from 'path';
import { Shift } from '@/lib/constants/schema';

function getShiftsByDate(
    date: Date,
    shifts: any[],
    range: 'day' | 'week' | 'month',
): any[] {
    let start: Date, end: Date;

    switch (range) {
        case 'day':
            start = startOfDay(date);
            end = endOfDay(date);
            break;
        case 'week':
            start = startOfWeek(date, { weekStartsOn: 1 });
            end = endOfWeek(date, { weekStartsOn: 1 });
            break;
        case 'month':
            start = startOfMonth(date);
            end = endOfMonth(date);
            break;
        default:
            throw new Error(
                "Invalid range. Use 'daily', 'weekly', or 'monthly'.",
            );
    }

    return shifts.filter(
        (shift) =>
            isWithinInterval(new Date(shift.startDate), { start, end }) ||
            isWithinInterval(new Date(shift.endDate), { start, end }),
    );
}
export async function GET(req: NextRequest) {
    try {
        const urlSearchParams = req.nextUrl.searchParams;

        const date = new Date(urlSearchParams.get('date') ?? '');
        const range = urlSearchParams.get('range') ?? 'weekly';

        const search = urlSearchParams.get('search') || '';

        const dataFilePath = path.join(process.cwd(), 'src/data/shifts.json');

        const shiftsData = fs.readFileSync(dataFilePath, 'utf-8');

        const shifts = JSON.parse(shiftsData);

        let data = getShiftsByDate(date, shifts, range as any);
        if (search) {
            const lowerCaseSearch = search.toLowerCase();
            data = data.filter((x) =>
                x.shiftNote.toLowerCase().includes(lowerCaseSearch),
            );
        }

        return NextResponse.json({
            data,
            message: 'Success',
            success: true,
        } as ApiResponseWithPagination<Shift>);
    } catch (e: any) {
        const status = e?.response?.status ?? 500;
        const errorData = e?.response?.data ?? { error: e.message };
        return NextResponse.json(
            { ...errorData, message: 'Failed to fetch shifts', success: false },
            {
                status,
            },
        );
    }
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        if (
            !body.shiftNote ||
            !body.startDate ||
            !body.startTime ||
            !body.endDate ||
            !body.endTime
        ) {
            return NextResponse.json(
                {
                    message:
                        'Missing required fields: shift note, start(date/time), end(date/time)',
                    success: false,
                },
                { status: 400 },
            );
        }
        const dataFilePath = path.join(process.cwd(), 'src/data/shifts.json');

        const shiftsData = fs.readFileSync(dataFilePath, 'utf-8');

        const shifts = JSON.parse(shiftsData);

        const newShift = {
            id: shifts.length ? shifts[shifts.length - 1].id + 1 : 1,
            ...body,
            start: new Date(`${body.startDate}T${body.startTime}:00`),
            end: new Date(`${body.endDate}T${body.endTime}:00`),
        };

        shifts.push(newShift);

        fs.writeFileSync(dataFilePath, JSON.stringify(shifts));

        return NextResponse.json(
            {
                message: dataFilePath,
                success: true,
                data: newShift,
            },
            { status: 201 },
        );
    } catch (e: any) {
        return NextResponse.json(
            {
                message: 'Error creating shift',
                success: false,
                error: e.message,
            },
            { status: 500 },
        );
    }
}
