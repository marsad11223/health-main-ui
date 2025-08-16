import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { StatusBadge } from '@/components/common/status-badge';
import { FacilityLicense } from '@/types/types';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';

type Props = {
    openDialog: boolean;
    setOpenDialog: (open: boolean) => void;
    dialogData?: FacilityLicense;
    onRenew?: (licenseId: string) => void;
};

export default function LicenseViewDialog({
    openDialog,
    setOpenDialog,
    dialogData,
    onRenew,
}: Props) {
    const formatDate = (date?: string) => {
        try {
            if (!date) return '';
            return format(new Date(date), 'd MMM yyyy');
        } catch (error) {
            console.error('Error formatting date:', error);
            return '';
        }
    };

    return (
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
            <DialogContent showCloseIcon className="max-w-4xl">
                <DialogHeader>
                    <DialogTitle>License Details</DialogTitle>
                    <DialogDescription>
                        See all the license details below.
                    </DialogDescription>
                    <div className="grid grid-cols-1 gap-5 pt-6 md:grid-cols-2">
                        <div className="grid gap-2">
                            <Label>License Number</Label>
                            <Input disabled value={dialogData?.number} />
                        </div>
                        <div className="grid gap-2">
                            <Label>License Fee</Label>
                            <Input disabled value={dialogData?.fees} />
                        </div>
                        <div className="grid gap-2">
                            <Label>License Type</Label>
                            <Input disabled value={dialogData?.type} />
                        </div>
                        <div className="grid gap-2">
                            <Label>Expiry Date</Label>
                            <Input
                                disabled
                                value={formatDate(dialogData?.expiryDate)}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label>Date of Issuance</Label>
                            <Input
                                disabled
                                value={formatDate(dialogData?.issuedDate)}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label>License Status</Label>
                            <StatusBadge>Active</StatusBadge>
                        </div>
                        <div className="grid gap-2">
                            <Label>License Document</Label>
                            <Input disabled />
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <Button
                            variant={'outline'}
                            className="border-primary text-primary hover:bg-primary hover:text-white"
                            onClick={() => onRenew?.(dialogData?.id || '')}
                        >
                            Renew License
                        </Button>
                    </div>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    );
}
