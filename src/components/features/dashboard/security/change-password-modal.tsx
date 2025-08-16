import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import ChangePasswordForm from './reset-password-form';
import CurrentPasswordForm from './current-password-form';
import React, { useState } from 'react';
export function ChangePasswordModal({
    open,
    onOpenChange,
}: {
    open: boolean;
    onOpenChange: () => void;
}) {
    const [step, setStep] = useState<'verify' | 'change'>('verify');
    const [showTitle, setShowTitle] = useState<boolean>(true);

    const handlePasswordVerified = () => {
        setStep('change');
    };
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseIcon={false} className="max-h-svh max-w-lg">
                <DialogHeader className="flex flex-row items-start justify-between">
                    {showTitle && (
                        <DialogTitle className="mb-3 w-full rounded-lg bg-[#23B59C33] p-5 text-center">
                            {step === 'change'
                                ? 'Enter and Confirm New Password'
                                : 'Enter Current Password'}
                        </DialogTitle>
                    )}
                </DialogHeader>
                {step === 'verify' && (
                    <CurrentPasswordForm
                        className="space-y-4"
                        onVerified={handlePasswordVerified}
                    />
                )}
                {step === 'change' && (
                    <ChangePasswordForm
                        className="space-y-4"
                        setShowTitle={setShowTitle}
                        onOpenChange={onOpenChange}
                    />
                )}
            </DialogContent>
        </Dialog>
    );
}
