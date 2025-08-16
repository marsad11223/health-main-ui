'use client';

import { HealthProForm } from '@/components/features/professionals/personalbio/personal-bio-form';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import Loader from '@/components/ui/loader';
import { ProfessionalBioFormValues } from '@/lib/constants/schema';
import {
    useGetProfPersonalBioQuery,
    useUpdateProfPersonalBioMutation,
} from '@/store/api-slices/professionals/bio-api';
import Image from 'next/image';
import { useState } from 'react';
import { toast } from 'sonner';

export default function HealthProPage() {
    const [open, setOpen] = useState(false);

    const { data, isFetching } = useGetProfPersonalBioQuery({});
    const [updateProfPersonalBio] = useUpdateProfPersonalBioMutation();

    // Use default values from API response
    const defaultValues: Partial<ProfessionalBioFormValues> = data?.data || {};

    // Handle form submission
    const onSubmit = async (values: ProfessionalBioFormValues) => {
        const res = await updateProfPersonalBio(values).unwrap();

        if (res.success) {
            toast.success(res.message ?? 'Personal Bio updated');
            setOpen(false);
        } else {
            toast.error(res.message ?? 'Failed to update bio');
        }
    };

    return (
        <div className="min-h-[100vh] bg-gray-100 py-10">
            <div className="mb-4 flex justify-center">
                <div className="mb-6 mt-2 text-center">
                    <Image
                        src="/simpleLogo.svg"
                        alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                        width={250}
                        height={50}
                        className="object-contain"
                    />
                </div>
            </div>

            {!isFetching ? (
                <div className="flex justify-center">
                    <HealthProForm
                        defaultValues={defaultValues}
                        onSubmit={onSubmit}
                        setOpen={() => setOpen(true)}
                        isEditable={false}
                    />
                </div>
            ) : (
                <Loader visible />
            )}

            <Dialog open={open} onOpenChange={(open) => setOpen(open)}>
                <DialogContent showCloseIcon className="max-w-4xl">
                    <DialogTitle className="text-center">
                        Please Confirm your Details Below
                    </DialogTitle>
                    <HealthProForm
                        defaultValues={defaultValues}
                        onSubmit={onSubmit}
                        isEditable={true}
                    />
                </DialogContent>
            </Dialog>
        </div>
    );
}
