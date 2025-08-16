import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import React, { useState } from 'react';
import { Button } from '../ui/button';

interface ConfirmActionProps {
    title: string;
    message: string;
    /**
     * node to trigger modal
     * */
    trigger: React.ReactElement;
    /**
     * Optional: function to run when the confirm button is clicked
     */
    onConfirm?: () => Promise<void>;
    /**
     * Optional: function to run when the cancel button is clicked
     */
    onCancel?: () => Promise<void>;
    /**
     * confirm button  text eg 'Delete' 'Confirm' 'Approved' etc
     */
    confirmButtonText?: string;
    /**
     * cancel button  text eg 'Cancel' 'Back' 'Close etc
     */
    cancelButtonText?: string;
    /**
     * Loading state when is running
     */
    loading?: boolean;
    variant?: 'default' | 'destructive' | 'ghost' | 'secondary' | 'link';

    children?: React.ReactNode;
}
export function ConfirmAction({
    trigger,
    title,
    message,
    onCancel,
    onConfirm,
    confirmButtonText = 'Confirm',
    cancelButtonText = 'Cancel',
    loading,
    variant = 'default',
    children,
}: ConfirmActionProps) {
    const [open, setOpen] = useState(false);

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                    <AlertDialogDescription>{message}</AlertDialogDescription>
                </AlertDialogHeader>

                {children}
                <AlertDialogFooter>
                    <Button
                        className="bg-gray-50 text-gray-900 hover:bg-gray-100"
                        onClick={async () => {
                            if (onCancel) await onCancel();
                            setOpen(false);
                        }}
                        variant={'outline'}
                        disabled={loading}
                        size={'sm'}
                    >
                        {cancelButtonText}
                    </Button>
                    <Button
                        variant={variant}
                        size={'sm'}
                        onClick={async () => {
                            if (onConfirm) await onConfirm();
                            setOpen(false);
                        }}
                        disabled={loading}
                    >
                        {confirmButtonText}
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
