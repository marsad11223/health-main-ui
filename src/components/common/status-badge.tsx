import { FC } from 'react';
import { cn } from '@/lib/utils';
import { cva, VariantProps } from 'class-variance-authority';

const statusBadgeVariants = cva(
    'rounded-full px-2.5 h-6 flex items-center gap-1 border w-min whitespace-nowrap leading-none text-sm font-medium',
    {
        variants: {
            variant: {
                success: 'border-green-500 bg-green-100 text-green-800',
                warning: 'border-yellow-500 bg-yellow-100 text-yellow-800',
                destructive: 'border-red-500 bg-red-100 text-red-800',
                disabled: 'border-gray-300 bg-gray-100 text-gray-800',
                primary: 'border-blue-500 bg-blue-100 text-blue-800',
                secondary: 'border-purple-500 bg-purple-100 text-purple-800',
                info: 'border-pink-500 bg-pink-100 text-pink-800',
            },
        },
        defaultVariants: {
            variant: 'success',
        },
    },
);

interface StatusBadgeProps
    extends React.HTMLAttributes<HTMLDivElement>,
        VariantProps<typeof statusBadgeVariants> {
    children: React.ReactNode;
    className?: string;
}

export const StatusBadge: FC<StatusBadgeProps> = ({
    children,
    variant,
    className,
}) => {
    return (
        <div className={cn(statusBadgeVariants({ variant, className }))}>
            {children}
        </div>
    );
};
