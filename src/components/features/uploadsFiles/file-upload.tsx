'use client';

import { useUploadFilesMutation } from '@/store/api-slices/facility/health/upload-file-api';
import * as React from 'react';

export type UploadStatus =
    | 'idle'
    | 'uploading'
    | 'failed'
    | 'completed'
    | 'pending';

export interface FileUpload {
    id: string;
    file: File;
    progress: number;
    status: UploadStatus;
}

interface FileUploadsResult {
    fileUploads: FileUpload[];
    addFiles: (files: File[]) => void;
    removeFile: (fileId: string) => void;
    retryUpload: (fileId: string) => void;
    isUploading: boolean;
    startUpload: () => void;
    setFileUploads: React.Dispatch<React.SetStateAction<FileUpload[]>>;
}

export function FileUploads(): FileUploadsResult {
    const [fileUploads, setFileUploads] = React.useState<FileUpload[]>([]);
    const [isUploading, setIsUploading] = React.useState(false);

    const [uploadFiles] = useUploadFilesMutation();

    // Add new files to state, start simulated upload
    const addFiles = (files: File[]) => {
        const newUploads: FileUpload[] = files.map((file) => ({
            id: `${file.name}-${Date.now()}`,
            file,
            progress: 0,
            status: 'pending',
        }));

        setFileUploads((prev) => [...prev, ...newUploads]);
    };

    // Remove a file by ID
    const removeFile = (fileId: string) => {
        setFileUploads((prev) => prev.filter((upload) => upload.id !== fileId));
    };

    // Retry upload for a failed file
    const retryUpload = (fileId: string) => {
        setFileUploads((prev) =>
            prev.map((upload) =>
                upload.id === fileId
                    ? { ...upload, progress: 0, status: 'pending' }
                    : upload,
            ),
        );
    };

    const startUpload = async () => {
        const uploadableFiles = fileUploads.filter(
            (upload) =>
                upload.status !== 'completed' && upload.status !== 'uploading',
        );

        if (uploadableFiles.length === 0) return;

        setIsUploading(true);

        try {
            for (const upload of uploadableFiles) {
                // Update status to uploading
                setFileUploads((prev) =>
                    prev.map((file) =>
                        file.id === upload.id
                            ? { ...file, status: 'uploading', progress: 0 }
                            : file,
                    ),
                );

                // Create FormData
                const formData = new FormData();
                formData.append('file', upload.file);

                // Perform upload
                const response = await uploadFiles(formData).unwrap();

                // Update file status to completed
                setFileUploads((prev) =>
                    prev.map((file) =>
                        file.id === upload.id
                            ? {
                                  ...file,
                                  progress: 100,
                                  status: 'completed',
                                  response,
                              }
                            : file,
                    ),
                );
            }
        } catch (error) {
            console.error('Error uploading files:', error);
            setFileUploads((prev) =>
                prev.map((file) =>
                    file.status === 'uploading'
                        ? {
                              ...file,
                              progress: 0,
                              status: 'failed',
                          }
                        : file,
                ),
            );
        } finally {
            setIsUploading(false);
        }
    };

    return {
        fileUploads,
        addFiles,
        removeFile,
        retryUpload,
        isUploading,
        startUpload,
        setFileUploads,
    };
}
