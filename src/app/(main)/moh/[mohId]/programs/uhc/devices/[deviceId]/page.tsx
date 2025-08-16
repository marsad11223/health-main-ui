'use client';
import DeviceDetailsForm from '@/components/features/devices/device-details-form';
import DeviceDetailsSideMenu from '@/components/features/devices/device-details-side-menu';

export default function DeviceDetailsPage() {
    return (
        <div>
            <div className="container">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            Device Management
                        </h1>
                        <p className="font-semibold text-gray-500">
                            UHC Devices
                        </p>
                    </div>
                </div>
                <div className="mt-[60px] flex flex-col space-y-5 lg:flex-row lg:space-x-5 lg:space-y-0">
                    <div className="w-full rounded-xl border bg-white p-6 shadow-custom-sm lg:w-3/12">
                        <DeviceDetailsSideMenu />
                    </div>

                    <div className="ml-auto w-full lg:w-9/12">
                        <DeviceDetailsForm />
                    </div>
                </div>
            </div>
        </div>
    );
}
