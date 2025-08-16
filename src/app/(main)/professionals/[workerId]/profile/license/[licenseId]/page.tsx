import LicenseDetails from '@/components/features/professionals/profile/license/license-details';
import React, { use } from 'react';

const LicenseDetailScreen = ({
    params,
}: {
    params: Promise<{ workerId: string; licenseId: string }>;
}) => {
    const { licenseId } = use(params);

    return (
        <div className="container">
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-2xl font-bold">License Management</h1>
                </div>
            </div>
            <LicenseDetails facilityId={licenseId} />
        </div>
    );
};

export default LicenseDetailScreen;
