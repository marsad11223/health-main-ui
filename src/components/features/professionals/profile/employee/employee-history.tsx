import { Button } from '@/components/ui/button';
import { EmploymentHistory } from '@/types/types';
import React from 'react';

const EmployeeHistory = ({ history }: { history: EmploymentHistory }) => {
    return (
        <div key={history.id} className="rounded-lg border bg-white p-4">
            <div className="flex items-start">
                <div className="mr-4 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                    IMDB
                </div>
                <div>
                    <h3 className="font-semibold text-blue-600">
                        {history.designation}
                    </h3>
                    <p className="text-sm">{history.organization}</p>
                    <p className="mt-1 text-xs text-gray-500">
                        {history.timeline}
                    </p>
                </div>
            </div>
            <p className="mt-3 text-sm text-gray-600">{history.description}</p>
            <div className="mt-4 text-right">
                <Button size={'sm'}>View</Button>
            </div>
        </div>
    );
};

export default EmployeeHistory;
