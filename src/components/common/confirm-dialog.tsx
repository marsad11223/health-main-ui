import React, { Dispatch, SetStateAction } from 'react';
import { Button, ButtonProps } from '../ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '../ui/dialog';

interface ConfirmDialogProps {
    title: string;
    description?: string;
    open: boolean;
    onOpenChange: Dispatch<SetStateAction<boolean>>;
    confirmButtonProps?: ButtonProps;
}

const ConfirmDiaLog: React.FC<ConfirmDialogProps> = ({
    title,
    description,
    open,
    onOpenChange,
    confirmButtonProps,
}) => {
    return (
        <>
            {/* Modal */}
            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent showCloseIcon={false}>
                    <DialogHeader className="flex flex-col items-center">
                        <DialogTitle className="text-xl">{title}</DialogTitle>
                        <DialogDescription>{description}</DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="mt-5 flex w-full flex-row items-center !justify-between">
                        <Button
                            variant={'outline'}
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>
                        <Button {...confirmButtonProps} />
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default ConfirmDiaLog;
