import { encrypt, decrypt } from '@/lib/utils';
import { NextRequest, NextResponse } from 'next/server';

const mockData: any = {
    users: [
        {
            _id: 1,
            uid: '9470wiopruewiur',
            name: 'Test User',
            email: 'test@email.com',
            is_active: true,
            role: 'Facility Owner',
        },
        {
            _id: 2,
            uid: '9470wiopruewiurre',
            name: 'John Doe',
            email: 'doe@email.com',
            role: 'Superintendent',
            is_active: true,
        },
        {
            _id: 2,
            uid: '9470wiopruewiuree',
            name: 'davin pro',
            email: 'abc@email.com',
            role: 'Health Professional',
            is_active: true,
        },
    ],
    user: [
        {
            _id: 1,
            uid: '9470wiopruewiur',
            name: 'Test User',
            email: 'test@email.com',
            role: 'admin',
            is_active: true,
        },
        {
            _id: 2,
            uid: '9470wiopruewiurre',
            name: 'John Doe',
            email: 'doe@email.com',
            role: 'admin',
            is_active: true,
        },
    ],
    assets: [
        {
            id: 1,
            equipmentType: 'Imaging',
            equipmentName: 'MRI Scanner',
            manufacturer: 'Siemens',
            serialNumber: 'MRI-001',
            model: 'MAGNETOM Altea',
            equipmentMake: 'Siemens Healthineers',
            utilizationRate: 'Ksh 2000/hour',
        },
        {
            id: 2,
            equipmentType: 'Imaging',
            equipmentName: 'CT Scanner',
            manufacturer: 'GE Healthcare',
            serialNumber: 'CT-012',
            model: 'Revolution EVO',
            equipmentMake: 'GE',
            utilizationRate: 'Ksh 1000/hour',
        },
        {
            id: 3,
            equipmentType: 'Life Support',
            equipmentName: 'Ventilator',
            manufacturer: 'Philips',
            serialNumber: 'VNT-301',
            model: 'Trilogy Evo',
            equipmentMake: 'Philips Respironics',
            utilizationRate: 'Ksh 15000/hour',
        },
        {
            id: 4,
            equipmentType: 'Surgical',
            equipmentName: 'Anesthesia Machine',
            manufacturer: 'Dräger',
            serialNumber: 'ANM-450',
            model: 'Perseus A500',
            equipmentMake: 'Dräger Medical',
            utilizationRate: 'Ksh 500/hour',
        },
        {
            id: 5,
            equipmentType: 'Diagnostic',
            equipmentName: 'Ultrasound Machine',
            manufacturer: 'Samsung',
            serialNumber: 'US-223',
            model: 'HS60',
            equipmentMake: 'Samsung Medison',
            utilizationRate: 'Ksh 1500/hour',
        },
    ],
    shifts: [
        {
            id: 1,
            department: 101,
            startTime: '15:30',
            startDate: '2025-01-10',
            endTime: '16:00',
            endDate: '2025-01-10',
            assignees: [1, 2],
            shiftNote: 'Morning shift',
        },
        {
            id: 10,
            department: 101,
            startTime: '16:00',
            startDate: '2025-01-10',
            endTime: '06:00',
            endDate: '2025-01-10',
            assignees: [1, 2],
            shiftNote: 'Morning shift',
        },
        {
            id: 2,
            department: 102,
            startTime: '14:00',
            startDate: '2025-01-11',
            endTime: '22:00',
            endDate: '2025-01-11',
            assignees: [3, 4],
            shiftNote: 'Afternoon shift',
        },
        {
            id: 3,
            department: 103,
            startTime: '23:00',
            startDate: '2025-01-08',
            endTime: '00:00',
            endDate: '2025-01-08',
            assignees: [5],
            shiftNote: 'Night shift',
        },
        {
            id: 4,
            department: 103,
            startTime: '23:00',
            startDate: '2025-01-12',
            endTime: '00:00',
            endDate: '2025-01-12',
            assignees: [5],
            shiftNote: 'Night shift',
        },
        {
            id: 6,
            department: 103,
            startTime: '14:00',
            startDate: '2025-01-12',
            endTime: '16:00',
            endDate: '2025-01-12',
            assignees: [5],
            shiftNote: 'Evening shift',
        },
    ],
    notifications: [
        {
            id: 1,

            title: '<b>Dr. John Chege</b> from <b>KMPDC</b> has requested a review ',
            description: 'Check facility license review',
            link: '#',
            date: '2025-01-14',
        },
        {
            id: 2,

            title: 'Scheduled Maintenance',
            description:
                'Our platform will undergo maintenance on 2025-01-20 from 2:00 AM to 5:00 AM UTC.',
            link: '#',
            date: '2025-01-10',
        },
        {
            id: 3,

            title: 'Welcome to the Community!',
            description:
                'Thank you for joining our platform. Explore your dashboard to get started.',
            link: '#',
            date: '2025-01-12',
        },
        {
            id: 4,
            imageUrl: 'https://via.placeholder.com/40',
            title: 'Security Update',
            description:
                'We recommend updating your account password to enhance security.',
            link: '#',
            date: '2025-01-13',
        },
    ],
};

export async function POST(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const method = request.method;

    if (pathname === '/api/auth/login' && method === 'POST') {
        const body = await request.json();
        const { email, password, module } = body;

        // Simulated authentication logic
        const user = mockData.users.find(
            (user: any) => user.email.toLowerCase() === email.toLowerCase(),
        );

        const decryptPassword = decrypt(password);
        if (user && decryptPassword === 'password123') {
            const logged_in_user = {
                message: 'Login successful',
                user: { ...user, module },
            };
            const response = JSON.stringify(
                { ...logged_in_user, code: 200 },
                null,
                2,
            );
            return NextResponse.json(encrypt(response), { status: 200 });
        } else {
            const response = {
                error: 'Invalid username or password',
                code: 401,
            };
            return NextResponse.json(response, {
                status: 401,
            });
        }
    }

    return NextResponse.json(
        { error: 'Invalid endpoint or method' },
        { status: 400 },
    );
}
