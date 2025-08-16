import { StatusBadge } from '@/components/common/status-badge';
import { Button } from '@/components/ui/button';
import { JobApplicationHistory } from '@/types/types';
import { Info } from 'lucide-react';
import React from 'react';

const JobApplicationHistoryCard = ({
    application,
}: {
    application: JobApplicationHistory;
}) => {
    return (
        <div
            key={application.id}
            className="v flex items-center justify-between rounded-lg border bg-white p-3"
        >
            <div className="flex items-start gap-4">
                <Info className="rounded-full outline outline-offset-2 outline-gray-400" />
                <div>
                    <h3 className="font-medium">
                        {application.designation} - {application.organization}
                    </h3>
                    <p className="text-xs text-gray-500">{application.time}</p>

                    <Button
                        variant={'ghost'}
                        size={'sm'}
                        className="p-0 text-sm text-blue-600 hover:bg-white"
                    >
                        View
                    </Button>
                </div>
            </div>
            <div className="flex items-center space-x-3">
                <StatusBadge>{application.status}</StatusBadge>
            </div>
        </div>
    );
};

export default JobApplicationHistoryCard;
