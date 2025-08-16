import MOHProfessionalDetailsForm from '@/components/features/moh/professionals/moh-professionals-details';
import { use } from 'react';
export default function EmployeeDetailsPage({
    params,
}: {
    params: Promise<{ idNumber: string; mohId: string }>;
}) {
    const { idNumber } = use(params);

    return (
        <div>
            <div className="container">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            Health Professionals
                        </h1>
                        <p className="font-semibold text-gray-500">
                            A list view of licensed health professionals
                        </p>
                    </div>
                </div>
                <div className="mt-8 flex flex-col space-y-5 lg:flex-row lg:space-x-5 lg:space-y-0">
                    <div className="mx-auto w-full">
                        <MOHProfessionalDetailsForm professionalId={idNumber} />
                    </div>
                </div>
            </div>
        </div>
    );
}
