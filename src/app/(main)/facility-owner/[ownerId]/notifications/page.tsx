'use client';

import { SearchInput } from '@/components/common/search-input';
import { NotificationCard } from '@/components/features/dashboard/notification-hub/notification-card';
import { Button } from '@/components/ui/button';
import Loader from '@/components/ui/loader';
import { useGetNotificationsQuery } from '@/store/api-slices/regulators/notifications-api';
import { ListFilter } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

export default function DashboardHomePage() {
    const searchParams = useSearchParams();
    const search = searchParams.get('search') ?? '';
    const { data: notifications, isLoading } = useGetNotificationsQuery({
        search,
    });
    return (
        <div className="container pt-4 md:pt-10">
            <div>
                <h1 className="text-2xl font-bold">Notifications</h1>
                <p className="font-semibold text-gray-500">
                    Here are your recent notifications
                </p>
            </div>

            <div className="mt-4">
                <div className="flex justify-end gap-4">
                    <SearchInput className="bg-white" />
                    <Button variant={'outline'}>
                        <ListFilter />
                        Filter
                    </Button>
                </div>
                <section className="mt-4 space-y-3 rounded-lg bg-white p-4">
                    {isLoading ? (
                        <Loader visible text="Loading Notifications" />
                    ) : (
                        <>
                            {notifications?.data?.map((item) => (
                                <NotificationCard
                                    key={item.id}
                                    title={item.title}
                                    time={item.date}
                                    description={item.description}
                                    className="rounded-lg"
                                    imageUrl={item.imageUrl}
                                    dismissible
                                    openButtonText="Open"
                                    onOpen={() => alert('Ok')}
                                    dismissButtonText="Dismiss"
                                    onDismiss={() => alert('Ok')}
                                />
                            ))}
                        </>
                    )}
                </section>
            </div>
        </div>
    );
}
