import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { SubmitHandler } from 'react-hook-form';
import { DialogDescription } from '@radix-ui/react-dialog';
import { Separator } from '@/components/ui/separator';
import { BirthNotification } from './birth-notification-schemas';
import { BirthNotificationForm } from './birth-notification-form';

export function BirthNotificationModal({
    data,
    title,
    open,
    onOpenChange,
    handler,
    readOnly = false,
}: {
    readOnly?: boolean;
    title: string;
    data?: BirthNotification;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    handler: SubmitHandler<Partial<BirthNotification>>;
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseIcon className="my-2 max-h-svh max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="mb-3">{title}</DialogTitle>
                    <DialogDescription className="hidden">
                        View or edit Birth Notification details
                    </DialogDescription>
                </DialogHeader>
                <Separator />
                <BirthNotificationForm
                    data={data}
                    readOnly={readOnly}
                    handler={handler}
                    onOpenChange={onOpenChange}
                    onCancel={() => onOpenChange(false)}
                    submitButtonText={data ? '' : 'Save'}
                />
            </DialogContent>
        </Dialog>
    );
}
