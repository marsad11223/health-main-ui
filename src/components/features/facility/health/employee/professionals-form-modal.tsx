import React from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import EmployeeModalForm from './employee-modal-form';

const ProfessionalsFormModal = ({
    title,
    open,
    onOpenChange,
}: {
    title: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) => {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseIcon={true} className="max-h-svh max-w-4xl">
                <DialogHeader className="flex flex-row items-start justify-between">
                    <DialogTitle className="mb-3">{title}</DialogTitle>
                </DialogHeader>
                <Separator className="mb-4" />

                <div>
                    <EmployeeModalForm onOpenChange={onOpenChange} />
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default ProfessionalsFormModal;
