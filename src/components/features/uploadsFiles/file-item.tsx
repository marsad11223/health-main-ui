import { Progress } from '@/components/ui/progress';
import { CheckCircle, File, Trash2, X } from 'lucide-react';
import React from 'react';
import { FileUpload } from './file-upload';

interface FileItemProps {
    upload: FileUpload;
    handleRetry: (id: string) => void;
    handleDelete: (id: string) => void;
}

const FileItem: React.FC<FileItemProps> = ({
    upload,
    handleRetry,
    handleDelete,
}) => {
    return (
        <div
            key={upload.id}
            className={`rounded-lg border p-4 ${
                upload.status === 'failed'
                    ? 'border-red-200 bg-red-50'
                    : 'border-gray-200'
            }`}
        >
            <div className="flex items-start justify-between">
                <div className="flex items-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded">
                        <File
                            size={50}
                            strokeWidth={1.5}
                            className="text-gray-400"
                        />
                    </div>
                    <div className="ml-2">
                        <p
                            className={`text-sm ${
                                upload.status === 'failed' ? 'text-red-600' : ''
                            }`}
                        >
                            {upload.file.name}
                        </p>
                        <p className="text-xs text-gray-500">
                            {Math.round(upload.file.size / 1024)} KB
                        </p>
                    </div>
                </div>

                <button
                    onClick={() => handleDelete(upload.id)}
                    className="text-red-500"
                >
                    {upload.status === 'uploading' ? (
                        <X className="h-5 w-5" />
                    ) : (
                        <Trash2 className="h-5 w-5" />
                    )}
                </button>
            </div>

            {upload.status === 'failed' ? (
                <div className="ml-10">
                    <p className="text-xs font-light text-red-600">
                        Upload failed, please try again
                    </p>
                    <button
                        onClick={() => handleRetry(upload.id)}
                        className="text-sm font-medium text-red-600"
                    >
                        Try again
                    </button>
                </div>
            ) : (
                <div className="ml-10">
                    <div className="flex items-center gap-2">
                        <Progress
                            value={upload.progress}
                            className="mb-1 h-2"
                        />

                        <span className="text-sm">{upload.progress}%</span>
                    </div>

                    <div className="flex items-center justify-between">
                        {upload.status === 'completed' ? (
                            <div className="flex items-center">
                                <CheckCircle className="mr-1 h-4 w-4 text-[#4264D0]" />
                                <span className="text-sm">Upload Complete</span>
                            </div>
                        ) : null}
                    </div>
                </div>
            )}
        </div>
    );
};

export default FileItem;
