import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Shift } from '@/types/types';
import ShiftRequestModal from './shift-details';
import { StatusBadge } from '@/components/common/status-badge';

export default function ViewShiftModal({
    shift,
    open,
    onOpenChange,
}: {
    shift?: Shift;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseIcon className="max-h-full max-w-xl">
                <DialogHeader className="flex w-full items-center justify-center">
                    <div className="mx-2 my-2 flex w-full items-center justify-between">
                        <DialogTitle>Shift Details</DialogTitle>
                        <StatusBadge>Confirmed</StatusBadge>
                    </div>
                </DialogHeader>
                <Separator />
                {shift && (
                    // shift-details.tsx
                    <ShiftRequestModal
                        shift={shift}
                        onOpenChange={onOpenChange}
                    />
                )}
            </DialogContent>
        </Dialog>
    );
}
