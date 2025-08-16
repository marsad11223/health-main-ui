'use client';

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import RMAForm from './rma-form';

interface FacilitiesFormModalProps {
    open: boolean;
    id: string;
    onOpenChange: (open: boolean) => void;
    title: string;
}

const RMAFormModal: React.FC<FacilitiesFormModalProps> = ({
    open,
    onOpenChange,
    title,
    id,
}) => {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseIcon={true} className="max-h-svh max-w-5xl">
                <DialogHeader className="flex flex-row items-start justify-between">
                    <DialogTitle className="mb-3">{title}</DialogTitle>
                </DialogHeader>
                <Separator />

                {/* Form */}
                <RMAForm id={id} onOpenChange={onOpenChange} />
            </DialogContent>

            {/* Form */}
        </Dialog>
    );
};

export default RMAFormModal;
