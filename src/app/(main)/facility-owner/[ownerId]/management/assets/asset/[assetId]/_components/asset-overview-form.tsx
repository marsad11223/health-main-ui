import { ConfigureAssetForm } from '@/components/features/facility-owner/assets/configure-asset-form';
import { useRouter } from 'next/navigation';
import React from 'react';

const AssetsOverviewSection = ({ data }: { data: any }) => {
    const router = useRouter();
    // const data = {
    //     assetCategory: 'Medical Equipment',
    //     equipmentType: 'Diagnostic Imaging Equipment',
    //     purchaseDate: '2023-10-22',
    //     purchasePrice: 'Ksh.100000',
    //     serialNumber: '2838373937',
    //     equipmentName: 'MRI Scanner',
    //     model: 'Siemens 1.5T',
    //     manufacturer: 'Siemens',
    //     brand: 'Siemens',
    //     purpose: 'Diagnostic imaging',
    //     assignFacility: 'Nairobi',
    //     maintenanceRequired: 'Yes',
    //     activatePay: 'Yes',
    //     depreciation: 'Yes',
    //     notes: 'Monthly calibration required for equipment.',
    //     maintenanceType: 'Routine',
    //     frequency: 'Monthly',
    //     reminder: '7 days before',
    //     utilizationType: 'billing_duration',
    //     duration: 'monthly',
    //     rate: 'Ksh.120000',
    //     depreciationRate: '10',
    //     lifeSpan: '10',
    //     salvageValue: 'Ksh.20000',
    // };

    return (
        <div className="w-full rounded-xl border bg-white p-2 shadow-custom-sm md:p-6">
            <ConfigureAssetForm
                data={data}
                onOpenChange={() => router.back()}
            />
        </div>
    );
};

export default AssetsOverviewSection;
