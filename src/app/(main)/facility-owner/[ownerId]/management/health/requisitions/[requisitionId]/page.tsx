'use client';

import FacilityOwnerRequisitionDetailsForm from '@/components/features/facility-owner/health/Requisitions/employee-details-form';
import RequistionDetailsSideMenu from '@/components/features/facility-owner/health/Requisitions/requisition-deail-side-menu';
import { useGetRequistionDataQuery } from '@/store/api-slices/facility-owner/health/requistions-api';
import { useParams } from 'next/navigation';

export default function SingleRequisition() {
    const params = useParams();
    const requisitionId = params?.requisitionId as string;

    const { data } = useGetRequistionDataQuery({
        id: requisitionId,
    });

    return (
        <div>
            <div className="container">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            Health Management
                        </h1>
                        <p className="font-semibold text-gray-500">
                            View and manage all Reqisitions{' '}
                        </p>
                    </div>
                </div>
                <div className="mt-[60px] flex flex-col space-y-5 lg:flex-row lg:space-x-5 lg:space-y-0">
                    <div className="w-full rounded-xl border bg-white p-6 shadow-custom-sm lg:w-3/12">
                        <RequistionDetailsSideMenu sideMenuData={data?.data} />
                    </div>

                    <div className="ml-auto w-full lg:w-9/12">
                        <FacilityOwnerRequisitionDetailsForm
                            data={data?.data}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
