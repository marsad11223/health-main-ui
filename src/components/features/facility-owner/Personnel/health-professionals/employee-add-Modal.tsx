import React from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import EmployeeFacilityOwnerModalForm from './employee-Modal-form';

const EmployeeAddModal = ({
    title,
    open,
    onOpenChange,
}: {
    title: string;
    module?: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) => {
    console.log(title);
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseIcon={true} className="max-h-svh max-w-4xl">
                <EmployeeFacilityOwnerModalForm onOpenChange={onOpenChange} />
            </DialogContent>
        </Dialog>
    );
};

export default EmployeeAddModal;
