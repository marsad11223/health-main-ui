import { Metadata } from 'next';
import InsurancePreAuthForm from './_components/pre-auth-insurance-form';
import PreAuthInsuranceSidebar from './_components/sidebar';

export const metadata: Metadata = {
    title: 'Pre Auth Insurance',
    description: 'View single insurance pre-authorization',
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
                    <PreAuthInsuranceSidebar />
                </div>

                <div className="w-full grow space-y-4 lg:w-auto">
                    <InsurancePreAuthForm />
                </div>
            </div>
        </div>
    );
}
