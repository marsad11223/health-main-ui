'use client';

import BioConformationForm from './PersonelBioForm';
import React from 'react';
import { useGetPersonalBioQuery } from '@/store/api-slices/regulators/bio-api';
import { Dialog, DialogContent } from '@/components/ui/dialog';

const PersonalForm: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    const { data: bio } = useGetPersonalBioQuery({});

    const onEditclick = () => {
        setIsModalOpen(true);
    };

    return (
        <>
            <BioConformationForm
                onEditclick={onEditclick}
                isEdit={false}
                userData={bio?.data}
            />

            <Dialog
                open={isModalOpen}
                onOpenChange={() => setIsModalOpen(false)}
            >
                <DialogContent className="max-w-4xl">
                    <BioConformationForm
                        isEdit={true}
                        setIsModalOpen={setIsModalOpen}
                        userData={bio?.data}
                    />
                </DialogContent>
            </Dialog>
        </>
    );
};

export default PersonalForm;
