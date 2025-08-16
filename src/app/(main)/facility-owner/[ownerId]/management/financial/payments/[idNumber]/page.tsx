import { Metadata } from 'next';
import PaymentDetailsForm from '@/components/features/dashboard/payments/payment-details-form';
import PaymenDetailsSideMenu from '@/components/features/dashboard/payments/payment-details-side-menu';

export const metadata: Metadata = {
    title: 'HealthPro | Financial Management',
    description: 'Manage your facility finances',
};

export default function PaymentsDetailsPage() {
    return (
        <div>
            <div className="container">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Payments</h1>
                        <p className="font-semibold text-gray-500">
                            View all your Payments
                        </p>
                    </div>
                </div>

                <div className="mt-8 flex flex-col space-y-5 lg:flex-row lg:space-x-5 lg:space-y-0">
                    <div className="w-full rounded-xl border bg-white p-6 shadow-custom-sm lg:w-3/12">
                        <PaymenDetailsSideMenu />
                    </div>

                    <div className="ml-auto w-full lg:w-9/12">
                        <PaymentDetailsForm />
                    </div>
                </div>
            </div>
        </div>
    );
}
