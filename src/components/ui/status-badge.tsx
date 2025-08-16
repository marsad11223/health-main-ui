import { cn } from '@/lib/utils';

type StatusBadgeProps = {
    children: React.ReactNode;
    variant?:
        | 'pending assignment'
        | 'assigned'
        | 'under maintenance'
        | 'decommissioned';
    className?: string;
};

export function StatusBadge({
    children,
    variant = 'pending assignment',
    className,
}: StatusBadgeProps) {
    const variantStyles = {
        'pending assignment': 'bg-yellow-50 text-yellow-700 border-yellow-200',
        assigned: 'bg-green-50 text-green-700 border-green-200',
        'under maintenance': 'bg-blue-50 text-blue-700 border-blue-200',
        decommissioned: 'bg-red-50 text-red-700 border-red-200',
    };

    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
                variantStyles[variant],
                className,
            )}
        >
            {children}
        </span>
    );
}
