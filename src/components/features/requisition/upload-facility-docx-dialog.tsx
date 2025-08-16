import { Button } from '@/components/ui/button';
import { Dialog, DialogTitle, DialogContent } from '@/components/ui/dialog';
import React, { useRef, useState } from 'react';
import { Label } from '@/components/ui/label';
import { UploadCloud } from 'lucide-react';
interface Props {
    open: boolean;
    onClose: () => void;
    action?: () => void;
    setOpenSuccessDialog: any;
}

const OrderSubmissionModal = ({
    open,
    onClose,
    action,
    setOpenSuccessDialog,
}: Props) => {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
        }
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (file) {
            setSelectedFile(file);
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogTitle>Requisitions</DialogTitle>
            <DialogContent className="max-w-2xl" showCloseIcon>
                <div className="space-y-4 pt-5">
                    <div>
                        <Label>Upload necessary Documents</Label>
                        <p className="text-sm text-gray-500">
                            Kindly attach the mandatory s11 documents to confirm
                            delivery
                        </p>
                        <div
                            className="mt-2 flex cursor-pointer flex-col items-center gap-3 rounded-xl border p-6 text-sm text-gray-600 hover:bg-gray-50"
                            onClick={() => fileInputRef.current?.click()}
                            onDrop={handleDrop}
                            onDragOver={handleDragOver}
                        >
                            <UploadCloud />
                            <p>
                                <span className="font-semibold text-primary">
                                    Click to Upload
                                </span>{' '}
                                or Drag and Drop
                            </p>
                            <p>PDF file</p>
                            {selectedFile && (
                                <p className="mt-2 text-sm text-green-700">
                                    Selected File: {selectedFile.name}
                                </p>
                            )}
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                accept=".pdf"
                                className="hidden"
                            />
                        </div>
                    </div>
                </div>
                <div className="mt-8 flex items-center justify-between space-x-2">
                    <Button
                        variant={'outlinePrimary'}
                        size={'lg'}
                        onClick={onClose}
                    >
                        Cancel
                    </Button>
                    <Button
                        size={'lg'}
                        onClick={() => {
                            onClose();
                            if (action) action();
                            setOpenSuccessDialog(true);
                        }}
                    >
                        Confirm Receipt
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default OrderSubmissionModal;
