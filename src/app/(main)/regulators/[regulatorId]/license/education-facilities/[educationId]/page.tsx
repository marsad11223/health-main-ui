import EducationFacilityDetails from '@/components/features/regulators/license-management/education/education-facility-details copy';
import { use } from 'react';
// Details pages for Education Facility using APIs of Health-Faciliities -> bcz of same Data Structure
export default function HealthFacilitiesDetailsPage({
    params,
}: {
    params: Promise<{ regulatorId: string; educationId: string }>;
}) {
    const { educationId } = use(params);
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
            <EducationFacilityDetails facilityId={educationId} />
        </div>
    );
}
