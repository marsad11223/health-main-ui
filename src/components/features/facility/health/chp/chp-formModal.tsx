import React from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import CommunityHealthPartnerForm from './chp-add-form';
import { useCreateNewCHPsMutation } from '@/store/api-slices/facility/health/chp-api';
import { toast } from 'sonner';

const ChpFormModal = ({
    title,
    open,
    onOpenChange,
}: {
    title: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) => {
    const [createNewCHPs] = useCreateNewCHPsMutation();

    const handleFormSubmit = async (data: any) => {
        console.log('Form Data:', data);
        const res = await createNewCHPs(data);

        if (res?.data?.success) {
            toast.success(res.data.message);
            onOpenChange(false);
            return;
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseIcon className="max-h-svh max-w-3xl">
                <DialogHeader className="flex flex-row items-start justify-between">
                    <DialogTitle className="mb-3">{title}</DialogTitle>
                </DialogHeader>
                <Separator className="mb-4" />

                <div className="mx-2 sm:mx-4">
                    <CommunityHealthPartnerForm
                        handleFormSubmit={handleFormSubmit}
                        onCancel={() => onOpenChange(false)}
                    />
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default ChpFormModal;
