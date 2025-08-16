import { AlertDialogHeader } from '@/components/ui/alert-dialog';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import React from 'react';
import { ConfigureAssetForm } from './configure-asset-form';

const ConfigureAsset = ({
    open,
    onOpenChange,
}: {
    open: boolean;
    onOpenChange: (open?: boolean) => void;
}) => {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseIcon className="max-w-4xl">
                <AlertDialogHeader className="flex flex-row items-center justify-between">
                    <DialogTitle> Configure Asset</DialogTitle>
                </AlertDialogHeader>
                <Separator className="my-3" />

                <ConfigureAssetForm onOpenChange={onOpenChange} />
            </DialogContent>
        </Dialog>
    );
};

export default ConfigureAsset;
