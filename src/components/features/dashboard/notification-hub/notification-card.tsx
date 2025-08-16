import CleanHtml from '@/components/ui/clean-html';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';
import Image from 'next/image';

interface NotificationCardProps {
    imageUrl?: string;
    title: string;
    description: string;
    time?: string;
    openButtonText?: string;
    dismissButtonText?: string;
    onOpen?: () => void;
    onDismiss?: () => void;
    dismissible?: boolean;
    className?: string;
}

export function NotificationCard({
    title,
    description,
    time,
    openButtonText = 'Open',
    onOpen,
    onDismiss,
    dismissible = true,
    className,
    imageUrl,
    dismissButtonText = 'Dismiss',
}: NotificationCardProps) {
    return (
        <div
            className={cn(
                'group relative rounded-[12px] border border-gray-300 bg-white p-4 duration-200 hover:bg-primary hover:text-white',

                className,
            )}
        >
            {dismissible && onDismiss && (
                <span
                    onClick={onDismiss}
                    className="text:bg-white absolute right-0 top-0 flex size-[36px] cursor-pointer items-center justify-center p-1 text-sm font-medium"
                >
                    <X className="size-4" />
                </span>
            )}
            <div className="flex">
                {imageUrl && (
                    <Image
                        src={imageUrl}
                        alt="Icon"
                        width={40}
                        height={40}
                        className="h-10 w-10 rounded-full object-cover"
                    />
                )}
                <div className="mt-4 md:mt-1">
                    <h3 className="flex items-baseline justify-start gap-2 text-sm font-medium">
                        <CleanHtml html={title} />
                        {time && (
                            <span className="whitespace-nowrap text-xs text-gray-400 group-hover:text-gray-100">
                                {time}
                            </span>
                        )}
                    </h3>
                    <div className="mt-2 text-sm">
                        <CleanHtml html={description} />
                    </div>
                    <div className="mt-4">
                        <div className="-mx-2 -my-1.5 flex gap-3">
                            {openButtonText && (
                                <span
                                    onClick={onOpen}
                                    className="cursor-pointer rounded-md px-1 py-1 text-sm font-medium text-primary hover:bg-primary hover:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-blue-50 group-hover:text-white"
                                >
                                    {openButtonText}
                                </span>
                            )}
                            {onDismiss && (
                                <span
                                    onClick={onDismiss}
                                    className="cursor-pointer rounded-md px-1 py-1 text-sm font-medium text-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2 focus:ring-offset-gray-50 group-hover:text-gray-300"
                                >
                                    {dismissButtonText}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
