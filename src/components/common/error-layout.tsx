import { cn } from '@/lib/utils';

type Props = {
    title?: string;
    description: string;
    visible: boolean;
    className?: string;
};

export default function ErrorLayout({
    title,
    description,
    visible,
    className,
}: Props) {
    if (!visible) return null;
    return (
        <div
            className={cn(
                'flex h-60 flex-col items-center justify-center gap-2 rounded-xl border-red-200 bg-red-100 p-12',
                className,
            )}
        >
            <p className="font-semibold text-red-500">
                {title || 'Something went wrong'}
            </p>
            <p className="text-sm text-red-500">{description}</p>
        </div>
    );
}
