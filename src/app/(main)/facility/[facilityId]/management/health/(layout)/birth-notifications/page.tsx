'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSearchParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import { BirthNotificationTable } from '@/components/features/facility/health/birth-notifications/birth-notifications-table';
import {
    BirthNotification,
    BirthNotificationPayload,
} from '@/components/features/facility/health/birth-notifications/birth-notification-schemas';
import {
    useCreateBirthNotificationMutation,
    useGetBirthNotificationsQuery,
} from '@/store/api-slices/facility/health/birth-notifications-api';
import { BirthNotificationModal } from '@/components/features/facility/health/birth-notifications/birth-notification-modal';

import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { toast } from 'sonner';

const PAGE_LIMIT = 10;
export default function FacilitiesHealthBirthNotificationsManagement() {
    const searchParams = useSearchParams();

    const page = searchParams.get('page');

    const search = searchParams.get('search');

    // Extract filters dynamically
    const filters: Record<string, string | string[]> = {};
    searchParams.forEach((value, key) => {
        if (key.startsWith('filter_')) {
            const filterKey = key.replace('filter_', ''); // Remove prefix
            filters[filterKey] = value.includes(',') ? value.split(',') : value; // Handle multiple values
        }
    });
    const [showAdd, setShowAdd] = useState(false);

    const { data, isLoading, isFetching } = useGetBirthNotificationsQuery({
        page: page ? Number(page as string) : 1,
        limit: PAGE_LIMIT,
        filters,
        search: search ?? undefined,
    });

    const [createBirthNotificationMutation] =
        useCreateBirthNotificationMutation();

    const createNotification = async (data: BirthNotificationPayload) => {
        try {
            const res = await createBirthNotificationMutation(data).unwrap();
            if (res.success) {
                setShowAdd(false);
                toast.success(
                    res.message ??
                        'Birth notification request created successfully',
                );
            } else {
                toast.error(
                    res.message ??
                        'Failed to create birth notification request',
                );
            }
        } catch (_error: any) {
            // error is already being handled by middleware
            // toast.error(
            //     error.data?.message ||
            //         error.message ||
            //         'Failed to update asset',
            // );
        }
    };
    return (
        <section>
            <h2 className="mb-3 font-bold capitalize text-black">
                All Birth Notification Request
            </h2>
            <Loader visible={isLoading || isFetching} />
            {!isLoading &&
                !isFetching &&
                (!data || (data && data.data?.length === 0)) && (
                    <EmptyState
                        title="No Birth Notification Request"
                        description="Click on '+Add' to enter new Birth Notification Request details"
                        icon={<File className="size-40" />}
                        button={
                            <Button
                                onClick={() => {
                                    setShowAdd(true);
                                }}
                            >
                                <Plus strokeWidth={2.5} />
                                <span>Add</span>
                            </Button>
                        }
                    />
                )}
            {data && data.success && data.data!.length > 0 && (
                <BirthNotificationTable
                    data={data.data as BirthNotification[]}
                    pagination={{
                        page: data.currentPage,
                        pageSize: PAGE_LIMIT,
                        totalCount: data.totalItems,
                    }}
                />
            )}
            <BirthNotificationModal
                title="Add Birth Notification Request"
                open={showAdd}
                onOpenChange={setShowAdd}
                handler={(data) =>
                    createNotification(data as BirthNotificationPayload)
                }
            />
        </section>
    );
}
