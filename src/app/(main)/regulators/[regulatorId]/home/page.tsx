'use client';
import DashboardNotificationCard from '@/components/features/dashboard/home/dashboard-notification-card';
import DashboardStatsCard from '@/components/features/dashboard/home/dashboard-stats-card';
import { Button } from '@/components/ui/button';
import { ArrowUp, BookOpen, ShieldQuestionIcon } from 'lucide-react';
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
import { useGetRegulatorsDashboardQuery } from '@/store/api-slices/regulators/dashboard-api';

export default function DashboardHomePage() {
    const {
        data: apiData,
        isLoading,
        error,
        isError,
    } = useGetRegulatorsDashboardQuery({
        regulatorId: '123',
    });

    const data = apiData?.data;

    const renderCardSubtitle = () => {
        // TODO: Implement the logic for the subtitle
        return (
            <p className="mt-2 flex items-center gap-1 text-sm font-medium">
                <span className="flex items-center">
                    <ArrowUp
                        className="size-4 text-green-500"
                        strokeWidth={2.5}
                    />
                    2%
                </span>
                <span>15% increase since last month</span>
            </p>
        );
    };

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
                    <section className="grid grid-cols-1 gap-6 pt-8 sm:grid-cols-2 md:grid-cols-4">
                        <DashboardStatsCard
                            title="New Registrations"
                            value={data?.stats.totalEmployees.toString() ?? ''}
                            subtitle={renderCardSubtitle()}
                        />
                        <DashboardStatsCard
                            title="New License Applicants"
                            value={
                                data?.stats.pendingEmployeeApprovals.toString() ??
                                ''
                            }
                            subtitle={renderCardSubtitle()}
                        />
                        <DashboardStatsCard
                            title="Health Professionals"
                            value={data?.stats.totalLeases.toString() ?? ''}
                            subtitle={renderCardSubtitle()}
                        />
                        <DashboardStatsCard
                            title="New Facilities"
                            value={data?.stats.expiringLeases.toString() ?? ''}
                            subtitle={renderCardSubtitle()}
                        />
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
                                <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
                                    <div className="rounded-xl bg-white p-4 pt-7 shadow">
                                        <div className="flex items-center gap-1">
                                            <ShieldQuestionIcon className="text-tertiary" />
                                            <p className="font-semibold">FAQ</p>
                                        </div>
                                        <p className="mt-1 text-sm font-medium text-gray-600">
                                            Get your questions answered here
                                        </p>
                                    </div>
                                    <div className="rounded-xl bg-white p-4 pt-7 shadow">
                                        <div className="flex items-center gap-1">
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
                            </div>
                        </div>
                    </section>
                </>
            )}
        </div>
    );
}
