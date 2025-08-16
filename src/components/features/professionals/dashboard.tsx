'use client';

import DashboardNotificationCard from '@/components/features/dashboard/home/dashboard-notification-card';
import { Button } from '@/components/ui/button';
import {
    BookOpen,
    HeartPulse,
    Radio,
    ShieldQuestionIcon,
    UserPlus,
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

import { useGetFacilityOwnerDashboardQuery } from '@/store/api-slices/facility-owner/dashboard-api';
import StatCard from '@/app/(main)/moh/[mohId]/home/(components)/stat-card';
import { CoinsStacked } from '@/assets/svgs';
import { StatusBadge } from '@/components/common/status-badge';
import Autoplay from 'embla-carousel-autoplay';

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

export function InfoCard({
    icon,
    title,
    subtitle,
    extra,
    children,
}: {
    icon: React.ReactNode;
    title: string;
    subtitle?: string;
    extra?: React.ReactNode;
    children?: React.ReactNode;
}) {
    return (
        <div className="flex h-32 flex-col justify-between space-y-2 rounded-xl bg-white p-4 px-2 py-4 shadow lg:px-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 lg:gap-3">
                    {icon && <div className="text-blue-600">{icon}</div>}
                    <div>
                        <h3 className="font-semibold leading-none text-gray-800">
                            {title}
                        </h3>
                        {subtitle && (
                            <p className="text-sm font-light text-gray-500">
                                {subtitle}
                            </p>
                        )}
                    </div>
                </div>
                {extra && (
                    <div className="text-sm font-medium text-green-600">
                        {extra}
                    </div>
                )}
            </div>
            {children && <div>{children}</div>}
        </div>
    );
}

// components/WalletCard.js
export function WalletCard({ amount }: { amount: string }) {
    return (
        <div className="space-y-4 rounded-xl bg-[#4264D0] p-2 text-white shadow lg:p-4">
            <div className="flex items-center justify-between">
                <div className="rounded-lg bg-white p-3">
                    <CoinsStacked />
                </div>
                <a href="#" className="text-sm font-medium">
                    Open wallet ↗
                </a>
            </div>

            <div className="mt-2 h-[112px] w-full rounded-xl border border-white border-opacity-50 bg-white bg-opacity-30 px-3 py-3 lg:px-6">
                <span className="text-sm text-white">Wallet</span>
                <br />

                <span className="text-lg font-semibold text-white">
                    KES {amount}
                </span>
            </div>
        </div>
    );
}

export default function DashboardHomePage() {
    const {
        data: apiData,
        isLoading,
        error,
        isError,
    } = useGetFacilityOwnerDashboardQuery({
        facilityId: '123',
    });

    const data = apiData?.data;
    return (
        <div className="container pt-4 md:pt-10">
            <div>
                <h1 className="text-2xl font-bold">Dashboard Overview</h1>
                <p className="font-semibold text-gray-500">
                    Welcome back Dr. John Doe
                </p>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-lg bg-blue-600 text-white">
                <div className="p-6">
                    <h1 className="text-2xl font-semibold">Welcome Daktari!</h1>
                    <p className="text-sm">
                        Here is an overview of your Afya Yangu account.
                    </p>
                </div>
                <Image
                    width={100}
                    height={100}
                    src="/doctor.svg"
                    alt="Doctor"
                    className="mr-8 hidden h-28 w-40 rounded-md object-cover md:block"
                />
            </div>

            <Loader visible={isLoading} />
            <ErrorLayout
                className="mt-8"
                description={(error as any)?.data?.error}
                visible={isError}
            />

            {!isLoading && data && (
                <>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                        <StatCard
                            title="Patient Count"
                            icon={UserPlus}
                            value={2420}
                            percentage={40}
                            chartData={DUMMY_DATA}
                        />

                        <StatCard
                            title="CPD Points"
                            icon={HeartPulse}
                            value={2420}
                            percentage={40}
                            chartData={DUMMY_DATA}
                        />

                        <StatCard
                            title="Critical Alerts"
                            icon={Radio}
                            value={2420}
                            percentage={40}
                            chartData={DUMMY_DATA}
                        />
                    </div>
                    <section className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-[70%_28%]">
                        {/* Left Section */}
                        <div>
                            <div>
                                <h2 className="font-semibold text-gray-900">
                                    News Updates
                                </h2>
                                <div className="mt-4">
                                    <div className="rounded-xl border bg-white p-4 pb-12 shadow-sm">
                                        <Carousel
                                            plugins={[
                                                Autoplay({
                                                    delay: 2000,
                                                }),
                                            ]}
                                        >
                                            <CarouselContent>
                                                {data?.newsUpdates &&
                                                    data.newsUpdates.map(
                                                        (_item) => (
                                                            <CarouselItem
                                                                key={_item.id}
                                                                className="cursor-pointer sm:basis-[38%]"
                                                            >
                                                                <div className="flex h-full flex-col items-start justify-between rounded-md border bg-white p-2 pb-5">
                                                                    <div className="w-full">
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
                                                                        Read
                                                                        more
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
                            {/* Notifications */}
                            <div>
                                <h2 className="mt-4 font-semibold text-gray-900">
                                    Notifications
                                </h2>
                                <div className="mt-4 grid gap-4">
                                    {data?.notifications.map((notification) => (
                                        <DashboardNotificationCard
                                            key={notification.id}
                                            message={notification.title}
                                            time={formatDistanceToNow(
                                                new Date(
                                                    notification.createdAt,
                                                ),
                                            )}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Section */}

                        <>
                            <div className="space-y-4 font-semibold text-gray-900">
                                <h2 className="text-lg font-semibold">
                                    Personal Details
                                </h2>

                                <InfoCard
                                    icon={
                                        <div>
                                            <Image
                                                src="/icons/globe.svg"
                                                alt="Globe"
                                                className="h-12 w-12 rounded-md object-cover"
                                                width={100}
                                                height={100}
                                            />
                                        </div>
                                    }
                                    title="License"
                                    subtitle="Pediatrics"
                                    extra={<StatusBadge>Active</StatusBadge>}
                                >
                                    <p className="text-xs text-gray-500">
                                        May 2019 – Present
                                    </p>
                                </InfoCard>

                                <InfoCard
                                    icon={
                                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100">
                                            🔵
                                        </div>
                                    }
                                    title="Facility"
                                    subtitle="Swift Healthcare"
                                >
                                    <div>
                                        <p className="text-xs text-gray-500">
                                            May 2020 – Present
                                        </p>

                                        <div className="mt-2 flex items-center justify-end">
                                            <Button
                                                variant={'ghost'}
                                                size="sm"
                                                className="text-blue-600"
                                            >
                                                View facility
                                            </Button>
                                        </div>
                                    </div>
                                </InfoCard>

                                <WalletCard amount="34,646" />

                                <div className="grid gap-6">
                                    <div className="flex flex-col justify-start gap-2 rounded-xl bg-white px-2 py-3 shadow lg:gap-4 lg:px-4 lg:py-6">
                                        <div className="flex items-center gap-2">
                                            <ShieldQuestionIcon className="text-tertiary" />
                                            <p className="font-semibold">FAQ</p>
                                        </div>
                                        <p className="mt-1 text-sm font-medium text-gray-600">
                                            Get your questions answered here
                                        </p>
                                    </div>
                                    <div className="flex flex-col justify-start gap-2 rounded-xl bg-white px-2 py-3 shadow lg:gap-4 lg:px-4 lg:py-6">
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
                            </div>
                        </>
                    </section>
                </>
            )}
        </div>
    );
}
