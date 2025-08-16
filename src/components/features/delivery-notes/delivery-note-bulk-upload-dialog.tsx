'use client';
import { File } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { CloudUpload, X } from 'lucide-react';
import { useRef, useState } from 'react';
import csvParser from 'csv-parser';

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit?: (parsedCsv: any[]) => void;
};

export function DeliveryNoteBulkUploadDialog({
    open,
    onOpenChange,
    onSubmit,
}: Props) {
    const [files, setFiles] = useState<File[]>([]);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const onRemoveFile = (index: number) => {
        setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
    };

    const handleFileUpload = () => {
        const data: any[] = [];
        files.forEach((file, index) => {
            const reader = new FileReader();

            reader.onload = () => {
                const csvString = reader.result as string;
                const rows: any[] = [];

                // Use csv-parser with mapHeaders to trim header names
                const csvStream = csvParser({
                    mapHeaders: ({ header }) => header && header.trim(),
                })
                    .on('data', (data) => rows.push(data))
                    .on('end', () => {
                        data.push(...rows);
                        if (index === files.length - 1) {
                            onOpenChange(false);
                            onSubmit?.(data);
                            setFiles([]);
                            onOpenChange(false);
                        }
                    })
                    .on('error', (error) => console.error(error));

                csvStream.write(csvString);
                csvStream.end();
            };

            reader.readAsText(file);
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>Bulk Upload</DialogTitle>
                </DialogHeader>

                {/* Body */}
                <div className="pt-6">
                    <div className="space-y-4 rounded-lg border border-input py-4 text-center">
                        <div className="inline-block rounded-lg border border-input p-1">
                            <CloudUpload />
                        </div>
                        <p>
                            <button
                                className="font-semibold text-primary"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                Click to Upload
                            </button>{' '}
                            or Drag and Drop
                        </p>
                        <p>CSV File</p>
                    </div>

                    <ul className="mt-5 space-y-5">
                        {files.map((file, index) => (
                            <li
                                key={file.name + index}
                                className="relative flex items-start gap-4 rounded-lg border border-input p-4"
                            >
                                <div>
                                    <File className="size-10" />
                                </div>
                                <div className="grow">
                                    <h6 className="font-semibold text-gray-700">
                                        {file.name}
                                    </h6>
                                    <p className="text-sm text-gray-600">
                                        {Math.floor(file.size / 1000)} Kb
                                    </p>
                                </div>

                                <button
                                    className="absolute right-1 top-1 rounded-full p-1 transition-colors hover:bg-gray-100"
                                    onClick={() => onRemoveFile(index)}
                                >
                                    <X className="size-4" />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept=".csv"
                    multiple
                    onChange={(e) => {
                        if (e.target.files) {
                            setFiles(Array.from(e.target.files));
                        }
                    }}
                />
                <DialogFooter className="mt-6 pt-4">
                    <div className="flex grow items-center justify-between gap-2">
                        <Button
                            onClick={() => {
                                // Reset files when canceling
                                setFiles([]);
                                onOpenChange(false);
                            }}
                            variant={'outline'}
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={() => {
                                if (files.length > 0) {
                                    handleFileUpload();
                                }
                            }}
                        >
                            Upload
                        </Button>
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
