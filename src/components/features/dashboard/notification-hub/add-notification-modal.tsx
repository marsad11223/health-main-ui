import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import React from 'react';
import { LicenseRenewalReminderForm } from './license-renewal-reminder-form';
import { LicenseRenewalPayload } from './notifications-schemas';
import { Separator } from '@/components/ui/separator';
import { useCreateLicenseRenewalReminderMutation } from '@/store/api-slices/regulators/notifications-api';
import { toast } from 'sonner';

const AddNotificationModal = ({
    title,
    open,
    onOpenChange,
}: {
    title: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) => {
    const [sendReminder] = useCreateLicenseRenewalReminderMutation();

    const sentLicenseReminder = async (data: LicenseRenewalPayload) => {
        try {
            const res = await sendReminder(data).unwrap();

            if (res.success) {
                onOpenChange(false);
                toast.success(res.message ?? 'Reminder created successfully');
            } else {
                toast.error(res.message ?? 'Failed to create reminder');
            }
        } catch (_error) {
            // toast will be shown buy api-error-middleware
            toast.error('Failed to create reminder');
        }
    };
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseIcon className="max-w-3xl bg-[#F4F4F8]">
                <DialogHeader>
                    <DialogTitle className="mb-3">
                        License Renewal Reminder {title}
                    </DialogTitle>
                    <Separator />
                    <ScrollArea className="md: h-full max-h-[600px] md:max-h-[800px]">
                        <LicenseRenewalReminderForm
                            handler={(data) =>
                                sentLicenseReminder(
                                    data as LicenseRenewalPayload,
                                )
                            }
                            cancelButtonText="Discard"
                            onCancel={() => onOpenChange(false)}
                        />
                    </ScrollArea>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    );
};

export default AddNotificationModal;
