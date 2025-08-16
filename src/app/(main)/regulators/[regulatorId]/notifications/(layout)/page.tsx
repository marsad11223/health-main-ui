// app/my-notifications/page.tsx
'use client';

import { NotificationList } from '@/components/features/dashboard/notification-hub/notification-list';
import { useSearchParams } from 'next/navigation';

export default function MyNotificationsPage() {
    const searchParams = useSearchParams();
    return (
        <NotificationList
            searchQuery={searchParams.get('search') ?? ''}
            emptyStateMessage="Your notifications will be shown here once available"
            showAllNotifications={true}
            filtersQuery={searchParams.get('filters') ?? ''}
        />
    );
}
