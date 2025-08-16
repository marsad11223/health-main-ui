'use client';

import { Button } from '@/components/ui/button';
import { CloudUpload } from 'lucide-react';
import { useRef, useState } from 'react';
import { Separator } from '@/components/ui/separator';

type FileUpload = {
    id: string;
    file: File;
    progress: number;
    status: 'uploading' | 'success' | 'error';
};

type Props = {
    onUpload?: (files: File[]) => void;
};

export default function DocumentUpload({ onUpload }: Props) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [fileUploads, setFileUploads] = useState<FileUpload[]>([]);
    const [isUploading] = useState(false);

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileSelection = (
        event: React.ChangeEvent<HTMLInputElement>,
    ) => {
        const files = Array.from(event.target.files || []);
        const newUploads = files.map((file) => ({
            id: Math.random().toString(36).substr(2, 9),
            file,
            progress: 0,
            status: 'uploading' as const,
        }));
        setFileUploads((prev) => [...prev, ...newUploads]);
        onUpload?.(files);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        const files = Array.from(e.dataTransfer.files);
        const newUploads = files.map((file) => ({
            id: Math.random().toString(36).substr(2, 9),
            file,
            progress: 0,
            status: 'uploading' as const,
        }));
        setFileUploads((prev) => [...prev, ...newUploads]);
        onUpload?.(files);
    };

    const handleDelete = (id: string) => {
        setFileUploads((prev) => prev.filter((upload) => upload.id !== id));
    };

    const FileItem = ({ upload }: { upload: FileUpload }) => (
        <div className="flex items-center justify-between rounded-lg border p-3">
            <div className="flex items-center gap-3">
                <div className="rounded-md border p-2">
                    <CloudUpload size={16} />
                </div>
                <div>
                    <p className="text-sm font-medium">{upload.file.name}</p>
                    <p className="text-xs text-gray-500">
                        {(upload.file.size / 1024).toFixed(2)} KB
                    </p>
                </div>
            </div>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDelete(upload.id)}
            >
                Delete
            </Button>
        </div>
    );

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h4 className="text-lg font-semibold">
                        Upload Accompanying Documents
                    </h4>
                    <p className="text-sm text-gray-500">
                        Please upload all relevant documents, such as Business
                        Permit, KRA PIN Certificate, and Compliance
                        Certifications.
                    </p>
                </div>
            </div>

            <div className="mx-2 mt-2 flex flex-col gap-4">
                {/* File input (hidden) */}
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={handleFileSelection}
                    multiple
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                />

                {/* Upload area */}
                <div
                    className="cursor-pointer rounded-lg border p-4 text-center"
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
                            <p className="text-gray-500">or drag and drop</p>
                        </div>
                        <p className="text-xs text-gray-400">
                            PDF, DOC, DOCX, JPG, JPEG, PNG (max. 10MB)
                        </p>
                    </div>
                </div>

                {/* File list */}
                <div className="space-y-4">
                    {fileUploads.map((upload) => (
                        <FileItem key={upload.id} upload={upload} />
                    ))}
                </div>

                <Separator />

                {/* Upload button */}
                {fileUploads.length > 0 && (
                    <Button
                        className="self-end"
                        size={'lg'}
                        disabled={isUploading}
                    >
                        {isUploading ? 'Uploading Files...' : 'Upload'}
                    </Button>
                )}
            </div>
        </div>
    );
}
