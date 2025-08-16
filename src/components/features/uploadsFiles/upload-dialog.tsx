// BulkUpload.tsx
import React, { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { CloudUpload, Upload } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import ConfirmDiaLog from '@/components/common/confirm-dialog';
import FileItem from './file-item';
import { FileUploads } from './file-upload';

export function UploadDialog() {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [showUploadDialog, setShowUploadDialog] = React.useState(false);
    const [isDeleteItem, setIsDeleteItem] = React.useState({
        open: false,
        id: '',
    });

    const {
        fileUploads,
        addFiles,
        removeFile,
        retryUpload,
        startUpload,
        isUploading,
        setFileUploads,
    } = FileUploads();

    // Handle file selection
    const handleFileSelection = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.length) {
            addFiles(Array.from(e.target.files));
            e.target.value = '';
        }
    };

    // Handle drag and drop
    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const files = e.dataTransfer.files;
        if (files?.length) {
            addFiles(Array.from(files));
        }
    };

    // Handle click on upload area
    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    useEffect(() => {
        if (showUploadDialog) {
            setFileUploads([]);
        }
    }, [showUploadDialog, setFileUploads]);

    return (
        <>
            <Button
                className="hidden border-[#4264D0] text-[#4264D0] sm:flex"
                onClick={() => setShowUploadDialog(true)}
                variant={'outline'}
                // disabled={true}
            >
                <Upload strokeWidth={2.5} />
                <span>Bulk Upload</span>
            </Button>

            <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
                <DialogContent showCloseIcon className="sm:max-w-2xl">
                    <DialogHeader>
                        <DialogTitle className="px-2 py-2">
                            Bulk Upload
                        </DialogTitle>
                    </DialogHeader>

                    <Separator />

                    <div className="mx-2 mt-2 flex flex-col gap-4">
                        {/* File input (hidden) */}
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            onChange={handleFileSelection}
                            multiple
                            accept=".csv"
                        />

                        {/* Upload area */}
                        <div
                            className="-gray-300 cursor-pointer rounded-lg border p-4 text-center"
                            onClick={handleUploadClick}
                            onDragOver={handleDragOver}
                            onDrop={handleDrop}
                        >
                            <div className="flex flex-col items-center gap-1">
                                <div className="rounded-md border p-2">
                                    <CloudUpload size={20} />
                                </div>
                                <div className="flex items-center gap-1">
                                    <p className="font-medium text-[#4264D0]">
                                        Click to upload
                                    </p>
                                    <p className="text-gray-500">
                                        or drag and drop
                                    </p>
                                </div>

                                <p className="text-xs text-gray-400">
                                    CSV (max. 800×400px)
                                </p>
                            </div>
                        </div>

                        {/* File list */}
                        <div className="space-y-4">
                            {fileUploads.map((upload) => (
                                <FileItem
                                    key={upload.id}
                                    upload={upload}
                                    handleDelete={() =>
                                        setIsDeleteItem({
                                            open: true,
                                            id: upload.id,
                                        })
                                    }
                                    handleRetry={retryUpload}
                                />
                            ))}
                        </div>

                        <Separator />

                        {/* Upload button */}
                        {fileUploads.length > 0 && (
                            <Button
                                className="self-end"
                                size={'lg'}
                                disabled={isUploading}
                                onClick={() => startUpload()}
                            >
                                {isUploading ? 'Uploading Files...' : 'Upload'}
                            </Button>
                        )}
                    </div>
                </DialogContent>

                <ConfirmDiaLog
                    title="Delete Template"
                    description="Are you sure you want to delete this template?"
                    open={isDeleteItem.open}
                    onOpenChange={() =>
                        setIsDeleteItem({ open: false, id: '' })
                    }
                    confirmButtonProps={{
                        children: 'Delete',
                        variant: 'destructive',
                        onClick: () => {
                            removeFile(isDeleteItem.id);
                            setIsDeleteItem({ open: false, id: '' });
                        },
                    }}
                />
            </Dialog>
        </>
    );
}

export default UploadDialog;
