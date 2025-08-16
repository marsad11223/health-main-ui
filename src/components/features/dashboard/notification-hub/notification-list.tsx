'use client';

import { EmptyState } from '@/components/common/empty-state';
import { NotificationCard } from '@/components/features/dashboard/notification-hub/notification-card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { timeAgo } from '@/lib/utils';
import { useGetNotificationsQuery } from '@/store/api-slices/regulators/notifications-api';
import { BellIcon } from 'lucide-react';

interface NotificationListProps {
    searchQuery: string;
    emptyStateMessage: string;
    showAllNotifications?: boolean;
    filtersQuery?: string;
}

export const NotificationList = ({
    searchQuery,
    emptyStateMessage,
    showAllNotifications = false,
    filtersQuery,
}: NotificationListProps) => {
    const { data: notifications } = useGetNotificationsQuery(
        { search: searchQuery, filters: filtersQuery },
        { refetchOnMountOrArgChange: true },
    );

    const filteredNotifications =
        notifications?.data?.filter((item) =>
            showAllNotifications ? true : item.sent,
        ) || [];

    return (
        <div className="pt-4">
            <ScrollArea className="h-1/2">
                <section className="space-y-3 rounded-[10px] bg-white px-[21px] py-4">
                    {!notifications?.data ||
                    notifications?.data.length === 0 ? (
                        <EmptyState
                            icon={<BellIcon size={50} />}
                            title="No Notifications"
                            description={emptyStateMessage}
                        />
                    ) : (
                        filteredNotifications.map((item) => (
                            <NotificationCard
                                key={item.id}
                                title={item.title}
                                time={timeAgo(item.date)}
                                description={item.description}
                                className="rounded-lg"
                                imageUrl={item.imageUrl}
                                dismissible
                                openButtonText={!item.sent ? 'Open' : ''}
                                onOpen={() => alert('Ok')}
                                dismissButtonText="Dismiss"
                                onDismiss={() => alert('Ok')}
                            />
                        ))
                    )}
                </section>
            </ScrollArea>
        </div>
    );
};
