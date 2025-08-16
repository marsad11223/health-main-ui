'use client';

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import FacilitiesAddForm from './facilities-add-form';

interface FacilitiesFormModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
}

const AddFacilitiesFormModal: React.FC<FacilitiesFormModalProps> = ({
    open,
    onOpenChange,
    title,
}) => {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseIcon={true} className="max-h-svh max-w-5xl">
                <DialogHeader className="flex flex-row items-start justify-between">
                    <DialogTitle className="mb-3">{title}</DialogTitle>
                </DialogHeader>
                <Separator />

                {/* Form */}
                <FacilitiesAddForm onOpenChange={onOpenChange} />
            </DialogContent>

            {/* Form */}
        </Dialog>
    );
};

export default AddFacilitiesFormModal;
