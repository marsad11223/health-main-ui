import { Metadata } from 'next';
import ClaimsInsuranceSidebar from './_components/claims-sidebar';
import ClaimsFormSection from './_components/claim-insurance-form';

export const metadata: Metadata = {
    title: 'Insurance Claims',
    description: 'View single insurance Claims',
};

export default function ViewPreAuthInsurancePage() {
    return (
        <div className="container pt-4 md:pt-10">
            {/* Head */}
            <div>
                <h1 className="text-2xl font-bold">Insurance</h1>
                <p className="font-semibold text-gray-500">
                    View Single Insurance Pre-authorization
                </p>
            </div>

            {/* Content */}
            <div className="mt-6 flex flex-col items-start space-y-5 lg:flex-row lg:space-x-5 lg:space-y-0">
                {/* Sidebar */}
                <div className="w-full rounded-xl border bg-white p-6 shadow-custom-sm lg:sticky lg:top-28 lg:w-80">
                    <ClaimsInsuranceSidebar />
                </div>

                <div className="w-full grow space-y-4 lg:w-auto">
                    <ClaimsFormSection />
                </div>
            </div>
        </div>
    );
}
