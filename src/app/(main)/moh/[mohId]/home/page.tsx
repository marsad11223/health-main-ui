'use client';
import DashboardNotificationCard from '@/components/features/dashboard/home/dashboard-notification-card';
import { Button } from '@/components/ui/button';
import {
    BookOpen,
    Laptop2,
    ShieldQuestionIcon,
    UserPlus,
    Users,
} from 'lucide-react';
import Image from 'next/image';
import {
    Carousel,
    CarouselContent,
    CarouselDots,
    CarouselItem,
} from '@/components/ui/carousel';
import { formatDistanceToNow } from 'date-fns';
import Loader from '@/components/ui/loader';
import ErrorLayout from '@/components/common/error-layout';
import StatCard from './(components)/stat-card';
import BarStatCard from './(components)/bar-stat-card';
import { useGetMohDashboardQuery } from '@/store/api-slices/moh/dashboard-api';
import { ROUTES } from '@/lib/constants/routes';

// Dummy data for the AreaChart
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

export default function DashboardHomePage() {
    const {
        data: apiData,
        isLoading,
        error,
        isError,
    } = useGetMohDashboardQuery({
        mohId: '123',
    });

    const data = apiData?.data;
    return (
        <div className="container pt-4 md:pt-10">
            <div>
                <h1 className="text-2xl font-bold">Dashboard Overview</h1>
                <p className="font-semibold text-gray-500">
                    Here is a visual overview of HealthPro
                </p>
            </div>
            <Loader visible={isLoading} text="Loading data..." />
            <ErrorLayout
                className="mt-8"
                description={(error as any)?.data?.error}
                visible={isError}
            />

            {!isLoading && data && (
                <>
                    <section className="grid grid-cols-1 gap-6 pt-8 sm:grid-cols-2 md:grid-cols-3">
                        <StatCard
                            title="Licensed Health Professionals"
                            icon={UserPlus}
                            value={2420}
                            percentage={40}
                            chartData={DUMMY_DATA}
                            viewHref={`${ROUTES.moh.dashboard('1').overview}/healthProfessionals`}
                        />
                        <StatCard
                            title="Educational Institutions"
                            icon={Users}
                            value={134}
                            percentage={-10}
                            chartData={DUMMY_DATA}
                            viewHref=""
                        />
                        <StatCard
                            title="Healthcare Facilities"
                            icon={Laptop2}
                            value={3716}
                            percentage={20}
                            chartData={DUMMY_DATA}
                            viewHref={`${ROUTES.moh.dashboard('1').overview}/healthFacilities`}
                        />
                    </section>

                    <section className="grid grid-cols-1 gap-6 pt-8 sm:grid-cols-2 md:grid-cols-3">
                        <div className="col-span-2">
                            <BarStatCard />
                        </div>
                        <div className="grid gap-6">
                            <div className="flex flex-col justify-start gap-4 rounded-xl bg-white px-4 py-6 shadow">
                                <div className="flex items-center gap-2">
                                    <ShieldQuestionIcon className="text-tertiary" />
                                    <p className="font-semibold">FAQ</p>
                                </div>
                                <p className="mt-1 text-sm font-medium text-gray-600">
                                    Get your questions answered here
                                </p>
                            </div>
                            <div className="flex flex-col justify-start gap-4 rounded-xl bg-white px-4 py-6 shadow">
                                <div className="flex items-center gap-2">
                                    <BookOpen className="text-tertiary" />
                                    <p className="font-semibold">
                                        Knowledge Base
                                    </p>
                                </div>
                                <p className="mt-1 text-sm font-medium text-gray-600">
                                    Learn more about HealthPro
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Notifications
                            </h2>
                            <div className="mt-4 grid gap-4">
                                {data?.notifications.map((notification) => (
                                    <DashboardNotificationCard
                                        key={notification.id}
                                        message={notification.title}
                                        time={formatDistanceToNow(
                                            new Date(notification.createdAt),
                                        )}
                                    />
                                ))}
                            </div>
                        </div>
                        <div>
                            <h2 className="font-semibold text-gray-900">
                                News Updates
                            </h2>
                            <div className="mt-4">
                                <div className="rounded-xl border bg-white p-4 pb-12 shadow-sm">
                                    <Carousel>
                                        <CarouselContent>
                                            {data?.newsUpdates &&
                                                data.newsUpdates.map(
                                                    (_item) => (
                                                        <CarouselItem
                                                            key={_item.id}
                                                            className="cursor-pointer sm:basis-1/2"
                                                        >
                                                            <div className="flex h-full flex-col items-start justify-between rounded-md border bg-white p-2 pb-5">
                                                                <div>
                                                                    <div className="aspect-4/3 w-full">
                                                                        <Image
                                                                            src={
                                                                                _item.image
                                                                            }
                                                                            alt="hello"
                                                                            className="size-full overflow-hidden rounded-md object-cover"
                                                                            height={
                                                                                130
                                                                            }
                                                                            width={
                                                                                270
                                                                            }
                                                                        />
                                                                    </div>
                                                                    <h3 className="mt-2 text-lg font-semibold">
                                                                        {
                                                                            _item.title
                                                                        }
                                                                    </h3>
                                                                    <p className="mt-2 line-clamp-2 text-xs font-medium text-gray-500">
                                                                        {
                                                                            _item.description
                                                                        }
                                                                    </p>
                                                                </div>
                                                                <Button
                                                                    size="sm"
                                                                    className="mt-2"
                                                                >
                                                                    Read more
                                                                </Button>
                                                            </div>
                                                        </CarouselItem>
                                                    ),
                                                )}
                                        </CarouselContent>
                                        <CarouselDots />
                                    </Carousel>
                                </div>
                            </div>
                        </div>
                    </section>
                </>
            )}
        </div>
    );
}
