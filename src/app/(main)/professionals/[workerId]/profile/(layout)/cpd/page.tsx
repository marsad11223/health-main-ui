'use client';
import StatCard from '@/app/(main)/moh/[mohId]/home/(components)/stat-card';
import { ROUTES } from '@/lib/constants/routes';
import { HeartPulse } from 'lucide-react';
import { EventCard } from './_components/event-card';

const DUMMY_DATA = [
    {
        name: 'Page A',
        uv: 4000,
    },
    {
        name: 'Page B',
        uv: 3000,
    },
    {
        name: 'Page C',
        uv: 2000,
    },
    {
        name: 'Page D',
        uv: 2780,
    },
    {
        name: 'Page E',
        uv: 1890,
    },
    {
        name: 'Page F',
        uv: 2390,
    },
    {
        name: 'Page G',
        uv: 3490,
    },
];

export default function CpdPage() {
    return (
        <div>
            <StatCard
                className="w-full sm:w-96"
                title="CPD Points"
                icon={HeartPulse}
                value={34}
                percentage={4}
                chartData={DUMMY_DATA}
                viewHref={`${ROUTES.moh.dashboard('1').overview}/healthProfessionals`}
            />
            <div className="my-8">
                <h2 className="text-lg font-bold">Acitivities</h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                <EventCard
                    imgSrc="https://cdn.pixabay.com/photo/2024/03/11/12/05/easter-8626470_960_720.jpg"
                    title="Easter Event"
                    date="12th March 2024"
                    description="Join us for a fun and festive Easter event!"
                    venue="Community Center"
                    credits={2}
                    eventLink="/"
                />
                <EventCard
                    imgSrc="https://cdn.pixabay.com/photo/2024/03/11/12/05/easter-8626470_960_720.jpg"
                    title="Easter Event"
                    date="12th March 2024"
                    description="Join us for a fun and festive Easter event!"
                    venue="Community Center"
                    credits={2}
                    eventLink="/"
                />
            </div>
        </div>
    );
}
