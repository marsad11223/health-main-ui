import EmployeeManagement from '@/components/features/professionals/profile/employee/employee-management';
import React, { use } from 'react';

const WorkerProfilePage = ({
    params,
}: {
    params: Promise<{ workerId: string }>;
}) => {
    const { workerId } = use(params);

    return <EmployeeManagement id={workerId} />;
};

export default WorkerProfilePage;
