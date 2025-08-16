import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

import React from 'react';
export function AccountModal({
    open,
    onOpenChange,
    setDeactivateAccount,
}: {
    open: boolean;
    onOpenChange: () => void;
    setDeactivateAccount: (value: boolean) => void;
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseIcon={false} className="max-h-svh max-w-md">
                <DialogHeader className="flex flex-row items-start justify-between">
                    <DialogTitle className="mb-3 w-full text-center">
                        Deactivate Account
                    </DialogTitle>
                </DialogHeader>
                <p className="text-center text-sm text-gray-600">
                    Are you sure you want to deactivate your HealthPro account?
                </p>
                <Button
                    size={'lg'}
                    className="mb-2 mt-5 w-full"
                    variant={'outline'}
                    onClick={() => {
                        onOpenChange();
                    }}
                >
                    Cancel
                </Button>
                <Button
                    size={'lg'}
                    className="w-full bg-[#ED1F24]"
                    variant={'default'}
                    onClick={() => {
                        setDeactivateAccount(true);
                        onOpenChange();
                    }}
                >
                    Deactivate
                </Button>
            </DialogContent>
        </Dialog>
    );
}
