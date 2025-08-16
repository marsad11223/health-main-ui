import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { SubmitHandler } from 'react-hook-form';
import { ShiftForm } from './shift-form';
import { Trash } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Shift } from '@/lib/constants/schema';

export function ViewShiftModal({
    shift,
    open,
    onOpenChange,
    handler,
    deleteShift,
}: {
    shift?: Shift;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    handler: SubmitHandler<Partial<Shift>>;
    deleteShift?: (Id: string) => void;
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseIcon className="max-h-full max-w-xl">
                <DialogHeader className="flex w-full items-center justify-center">
                    <div className="my-2 flex w-full items-center justify-between">
                        <DialogTitle>
                            {shift ? 'Edit' : 'New'} Shift
                        </DialogTitle>

                        {shift && (
                            <button
                                onClick={() =>
                                    deleteShift && deleteShift(shift.id)
                                }
                            >
                                <Trash className="text-[#D93025]" size={20} />
                            </button>
                        )}
                    </div>
                </DialogHeader>
                <Separator />
                <ShiftForm shift={shift} handler={handler} />
            </DialogContent>
        </Dialog>
    );
}
