import HealthFacilityDetails from '@/components/features/regulators/license-management/health/health-facility-details';
import { use } from 'react';

export default function HealthFacilitiesDetailsPage({
    params,
}: {
    params: Promise<{ regulatorId: string; id: string }>;
}) {
    const { id } = use(params);

    return (
        <div className="container">
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-2xl font-bold">License Management</h1>
                    <p className="font-semibold text-gray-500">
                        Health Professionals
                    </p>
                </div>
            </div>
            <HealthFacilityDetails facilityId={id} />
        </div>
    );
}
