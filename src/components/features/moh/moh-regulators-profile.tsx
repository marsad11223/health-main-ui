'use client';
import React from 'react';
import MohRegulatoryForm from './moh-regulator-form';
import { useCreateRegulatorProfileMutation } from '@/store/api-slices/moh/regulators-api';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { ROUTES } from '@/lib/constants/routes';
import { MohRegulatorFormValues } from '@/lib/constants/schema';

const MohRegulatoryBodyProfile = () => {
    const router = useRouter();
    const [createRegulatorProfile, { isLoading }] =
        useCreateRegulatorProfileMutation();

    const handleSaveFormData = async (data: MohRegulatorFormValues) => {
        // save form data to the server
        const response = await createRegulatorProfile({ data });

        if (response.data?.success) {
            toast.success(response.data.message);
            router.push(ROUTES.moh.regulators('1').home); // Redirect to the profile page
        }
    };

    return (
        <section className="container">
            <MohRegulatoryForm
                handleSaveData={handleSaveFormData}
                loading={isLoading}
            />
        </section>
    );
};

export default MohRegulatoryBodyProfile;
