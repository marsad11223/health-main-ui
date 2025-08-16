'use client';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { ImageIcon, PaperclipIcon, SmileIcon, XIcon } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import Picker from '@emoji-mart/react';
import data from '@emoji-mart/data';

interface Props {
    className?: string;
    value?: string;
    onChange: (value: string) => void;
    placeholder?: string;
    onAttachImages: (images: File[]) => void;
    onAttachFiles: (files: File[]) => void;
    onEmojiClick?: () => void;
}

export function NotificationTextarea({
    className,
    onAttachFiles,
    onAttachImages,
    onChange,
    placeholder = 'Type your message',
    value,
}: Props) {
    const imageInputRef = useRef<HTMLInputElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [files, setFiles] = useState<FileList | null>(null);
    const [images, setImages] = useState<FileList | null>(null);
    const [previews, setPreviews] = useState<string[]>([]);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);

    const createFileList = (files: File[]): FileList => {
        const dataTransfer = new DataTransfer();

        files.forEach((file) => {
            dataTransfer.items.add(file);
        });

        return dataTransfer.files;
    };

    const handleImageClick = () => {
        if (imageInputRef.current) {
            imageInputRef.current.click();
        }
    };

    const handleFileClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const removeFile = (index: number) => {
        if (files) {
            const _files = Array.from(files);
            if (index >= 0 && index < _files.length) {
                _files.splice(index, 1);
            }
            setFiles(createFileList(_files));
        }
    };

    const removeImage = (index: number) => {
        if (images) {
            const updatedImages = Array.from(images);
            updatedImages.splice(index, 1);
            setImages(createFileList(updatedImages));
            onAttachImages(updatedImages);

            const updatedPreviews = [...previews];
            updatedPreviews.splice(index, 1);
            setPreviews(updatedPreviews);
        }
    };

    const handleEmojiSelect = (emoji: any) => {
        onChange((value || '') + emoji.native);
        setShowEmojiPicker(false);
    };

    useEffect(() => {
        if (files) {
            setFiles(files);
            onAttachFiles(Array.from(files));
        }

        if (images) {
            setImages(images);
            onAttachImages(Array.from(images));
            const urls = Array.from(images).map((file) =>
                URL.createObjectURL(file),
            );
            setPreviews(urls);
        }
    }, [files, images, onAttachFiles, onAttachImages]);

    return (
        <div className="relative">
            <div className="rounded-lg border border-gray-300 shadow-sm">
                <Textarea
                    rows={5}
                    className={cn(
                        'block w-full border-0 py-3 ring-0 sm:text-sm',
                        className,
                    )}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                />

                {files?.length || images?.length ? (
                    <section className="space-y-2 p-2">
                        <div className="flex flex-col gap-2">
                            {Array.from(files!).map((file, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2"
                                >
                                    <span className="text-sm text-gray-700">
                                        {file.name}
                                    </span>
                                    <XIcon
                                        size={16}
                                        className="cursor-pointer text-red-500 hover:text-red-700"
                                        onClick={() => removeFile(index)}
                                    />
                                </div>
                            ))}
                        </div>
                        <div className="flex flex-wrap justify-start gap-4">
                            {previews.map((pre, index) => (
                                <div className="relative" key={index}>
                                    <Image
                                        width={48}
                                        height={48}
                                        src={pre}
                                        alt="Preview"
                                        className="h-12 w-12 rounded-lg border-2 border-gray-50 object-cover shadow-lg"
                                    />
                                    <span
                                        onClick={() => removeImage(index)}
                                        className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 transform cursor-pointer items-center justify-center rounded-full bg-white text-red-500 hover:bg-red-500 hover:text-white"
                                    >
                                        <XIcon size={16} />
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>
                ) : null}
                <div className="py-2 pr-2">
                    <div className="flex items-center justify-end space-x-3">
                        <input
                            type="file"
                            accept=".pdf,.doc,.docx,.txt"
                            ref={fileInputRef}
                            style={{ display: 'none' }}
                            multiple
                            onChange={(e) => setFiles(e.target.files)}
                        />
                        <input
                            type="file"
                            accept="image/*"
                            ref={imageInputRef}
                            style={{ display: 'none' }}
                            multiple
                            onChange={(e) => setImages(e.target.files)}
                        />
                        <button
                            type="button"
                            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-400 hover:text-gray-500"
                            onClick={() => handleFileClick()}
                        >
                            <PaperclipIcon
                                className="h-5 w-5"
                                aria-hidden="true"
                            />
                            <span className="sr-only">Attach a file</span>
                        </button>
                        <button
                            type="button"
                            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-400 hover:text-gray-500"
                            onClick={() => handleImageClick()}
                        >
                            <ImageIcon className="h-5 w-5" aria-hidden="true" />
                            <span className="sr-only">Image</span>
                        </button>
                        <button
                            type="button"
                            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-400 hover:text-gray-500"
                            onClick={() => setShowEmojiPicker((prev) => !prev)}
                        >
                            <SmileIcon className="h-5 w-5" aria-hidden="true" />
                            <span className="sr-only">Emoji</span>
                        </button>
                    </div>
                </div>
            </div>

            {showEmojiPicker && (
                <div className="absolute bottom-16 right-4 z-50">
                    <Picker
                        data={data}
                        onEmojiSelect={handleEmojiSelect}
                        theme={'light'}
                    />
                </div>
            )}
        </div>
    );
}
