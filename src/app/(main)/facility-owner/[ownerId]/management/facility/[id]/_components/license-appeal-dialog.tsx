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
import { UploadCloud } from 'lucide-react';

type Props = {
    openDialog: boolean;
    setOpenDialog: (open: boolean) => void;
    dialogData?: any;
};

export default function LicenseAppealDialog({
    openDialog,
    setOpenDialog,
}: Props) {
    return (
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
            <DialogContent className="max-w-3xl">
                <DialogHeader>
                    <DialogTitle>New License Application</DialogTitle>
                    <DialogDescription>
                        Please input your details below and make the payment to
                        complete your application
                    </DialogDescription>
                </DialogHeader>

                {/* Body */}
                <div className="space-y-4 pt-5">
                    <div className="space-y-2">
                        <Label>Describe the reason for your appeal below</Label>
                        <Textarea />
                    </div>
                    <div>
                        <Label>Upload Accompanying Documents</Label>
                        <div className="mt-2 flex flex-col items-center gap-3 rounded-xl border p-6 text-sm text-gray-600">
                            <UploadCloud />
                            <p>
                                <button className="font-semibold text-primary">
                                    Click to Upload
                                </button>{' '}
                                or Drag and Drop
                            </p>
                            <p>PDF file</p>
                        </div>
                    </div>
                </div>

                <div className="mt-12 flex justify-between pb-4">
                    <Button
                        variant={'outline'}
                        className="border-primary text-primary hover:bg-primary hover:text-white"
                    >
                        Cancel
                    </Button>
                    <Button>Proceed</Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
