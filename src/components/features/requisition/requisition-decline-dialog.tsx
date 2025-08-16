import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

type Props = {
    openDialog: boolean;
    setOpenDialog: (open: boolean) => void;
    dialogData?: any;
};

export default function RequisitionDeclineDialog({
    openDialog,
    setOpenDialog,
}: Props) {
    return (
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
            <DialogContent className="max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Decline Requisition</DialogTitle>
                    <DialogDescription>
                        Provide details below to support your decision
                    </DialogDescription>
                </DialogHeader>

                {/* Body */}
                <div className="space-y-4 pt-5">
                    <div className="space-y-2">
                        <Label>
                            Kindly state your reason for declining the
                            requisition in the space provided below. *
                        </Label>
                        <Textarea placeholder="Type here..." />
                    </div>
                </div>

                <div className="mt-8 flex justify-between pb-4">
                    <Button
                        variant={'outline'}
                        className="border-primary text-primary hover:bg-primary hover:text-white"
                        onClick={() => setOpenDialog(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant={'destructive'}
                        onClick={() => setOpenDialog(false)}
                    >
                        Decline
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
