import { cn } from '@/lib/utils';
import React from 'react';

interface EmptyStateProps {
    icon?: React.ReactNode;
    title: string;
    description: string;
    button?: React.ReactNode;
    className?: string;
    iconClassName?: string;
    titleClassName?: string;
    descriptionClassName?: string;
}
export function EmptyState({
    icon: Icon,
    title,
    description,
    button,
    className,
    iconClassName,
    titleClassName,
    descriptionClassName,
}: EmptyStateProps) {
    return (
        <div className={cn('space-y-8 text-center', className)}>
            {Icon && (
                <div className={cn('flex justify-center', iconClassName)}>
                    {Icon}
                </div>
            )}
            <div>
                <h3
                    className={cn(
                        'mt-2 text-sm font-medium text-gray-900',
                        titleClassName,
                    )}
                >
                    {title}
                </h3>
                <p
                    className={cn(
                        'mt-1 text-sm text-gray-500',
                        descriptionClassName,
                    )}
                >
                    {description}
                </p>
            </div>

            {button && <div className="mt-6">{button}</div>}
        </div>
    );
}
