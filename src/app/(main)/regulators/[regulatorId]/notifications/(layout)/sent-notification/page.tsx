// app/sent-notifications/page.tsx
'use client';

import { NotificationList } from '@/components/features/dashboard/notification-hub/notification-list';
import { useSearchParams } from 'next/navigation';

const SentNotification = () => {
    const searchParams = useSearchParams();
    return (
        <NotificationList
            searchQuery={searchParams.get('search') ?? ''}
            emptyStateMessage="Your sent notifications will be shown here once available"
        />
    );
};

export default SentNotification;
