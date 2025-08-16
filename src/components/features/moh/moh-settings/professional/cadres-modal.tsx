import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import React from 'react';
import CadreForm from './cadres-form';

const AddCadresModal = ({
    title,
    open,
    onOpenChange,
}: {
    title: string;
    open?: boolean;
    onOpenChange: (open: boolean) => void;
}) => {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseIcon={true} className="max-h-svh max-w-2xl">
                <DialogHeader className="flex flex-row items-start justify-between">
                    <DialogTitle className="mb-3">{title} Cadres</DialogTitle>
                </DialogHeader>
                <Separator className="mb-4" />
                <div className="mx-1">
                    <CadreForm onOpenChange={onOpenChange} />
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default AddCadresModal;
