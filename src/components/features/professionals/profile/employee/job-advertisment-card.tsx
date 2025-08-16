import { Button } from '@/components/ui/button';
import { JobAdvertisement } from '@/types/types';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

const JobAdvertisementCard = ({
    advertisements,
}: {
    advertisements: JobAdvertisement;
}) => {
    return (
        <div className="rounded-lg bg-white p-4 shadow">
            <div className="relative mb-3 h-40 overflow-hidden rounded-lg bg-blue-100">
                <div className="absolute inset-0 flex items-center justify-center">
                    <Image
                        src={`/api/placeholder/400/320?job=${advertisements}`}
                        alt={`Job Ad `}
                        width={400}
                        height={200}
                        className="h-full w-full object-cover"
                    />
                </div>
            </div>
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">
                    {advertisements.designation}
                </h3>
                <p className="text-xs text-gray-500">
                    {advertisements.createdAt}
                </p>
            </div>

            <p className="text-sm">{advertisements.organization}</p>

            <p className="mt-2 text-sm text-gray-600">
                {advertisements.description}
            </p>
            <div className="mt-4">
                <Button size={'sm'}>
                    Apply Now
                    <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
            </div>
        </div>
    );
};

export default JobAdvertisementCard;
