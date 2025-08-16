'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
    Building2,
    ClipboardList,
    Layers3,
    MapPin,
    Hourglass,
    Check,
    X,
} from 'lucide-react';
import Link from 'next/link';
import { StatusBadge } from '@/components/common/status-badge';

interface SubCountyCardProps {
    name: string;
    requisitions: number;
    devicesRequested: number;
    facilities: number;
    approved: number;
    pending: number;
    declined: number;
    viewLink: string;
}

export function SubCountyCard({
    name,
    requisitions,
    devicesRequested,
    facilities,
    approved,
    pending,
    declined,
    viewLink,
}: SubCountyCardProps) {
    return (
        <Card className="w-full rounded-xl border p-4 shadow-sm">
            <CardContent className="space-y-3 p-0">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-semibold text-gray-800">
                        <MapPin className="h-4 w-4" />
                        {name}
                    </div>
                    <Link
                        href={viewLink}
                        className="text-sm font-semibold text-blue-600 hover:text-blue-400"
                    >
                        View Details
                    </Link>
                </div>
                <Separator />
                {/* Stats */}
                <div className="w-3/4 space-y-3 text-sm text-gray-600">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <ClipboardList className="h-4 w-4" />
                            Total Requisitions:
                        </div>
                        <span className="font-medium text-gray-800">
                            {requisitions}
                        </span>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Layers3 className="h-4 w-4" />
                            Total Devices Requested:
                        </div>
                        <span className="font-medium text-gray-800">
                            {devicesRequested}
                        </span>
                    </div>
                </div>{' '}
                <div>
                    <Separator />
                    <div className="my-2 flex w-3/4 items-center justify-between text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            <Building2 className="h-4 w-4" />
                            Requesting Facilities:
                        </div>
                        <span className="font-medium text-gray-800">
                            {facilities}
                        </span>
                    </div>
                </div>
                {/* Status Summary */}
                <div className="flex items-center gap-2 pt-3">
                    <StatusBadge variant={'success'} className="text-xs">
                        <Check size={15} /> {approved} Approved
                    </StatusBadge>{' '}
                    <StatusBadge variant={'warning'} className="text-xs">
                        <Hourglass size={15} /> {pending} Pending
                    </StatusBadge>
                    <StatusBadge variant={'destructive'} className="text-xs">
                        <X size={15} /> {declined} Declined
                    </StatusBadge>
                </div>
            </CardContent>
        </Card>
    );
}
