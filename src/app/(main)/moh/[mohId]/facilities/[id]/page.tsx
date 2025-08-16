'use client';
import MOHSingleFacility from '@/components/features/moh/moh-single-facility';
import Loader from '@/components/ui/loader';
import { useGetMOHFacilityQuery } from '@/store/api-slices/moh/moh-facilities-api';
import React, { use } from 'react';

export default function MOHFacilityPage({
    params,
}: {
    params: Promise<{ id: number; mohId: string }>;
}) {
    const { id: facilityId, mohId } = use(params);

    const { data, isLoading } = useGetMOHFacilityQuery(
        { facilityId: facilityId ?? 0 },
        { skip: !facilityId, refetchOnMountOrArgChange: true },
    );

    return (
        <div className="flex size-full flex-col justify-start">
            {isLoading && (
                <div className="flex h-full items-center justify-center">
                    <Loader />
                </div>
            )}

            {data?.data && (
                <MOHSingleFacility facility={data?.data} mohId={mohId} />
            )}
        </div>
    );
}
