import * as React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';
import { FieldError } from 'react-hook-form';
import { Label } from './label';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    startIcon?: LucideIcon;
    endIcon?: LucideIcon;
    label?: string;
    labelClasses?: string;
    onIconClick?: () => void;
    error?: string | FieldError;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    (
        {
            className,
            type,
            startIcon,
            endIcon,
            onIconClick,
            label,
            labelClasses,
            error = '',
            ...props
        },
        ref,
    ) => {
        const StartIcon = startIcon;
        const EndIcon = endIcon;

        return (
            <div>
                {label && (
                    <Label className={cn('mb-1.5 inline-block', labelClasses)}>
                        {label}
                        {props.required && (
                            <span className="ml-1 text-red-500">*</span>
                        )}
                    </Label>
                )}
                <div className="relative h-full w-full">
                    {StartIcon && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 transform">
                            <StartIcon
                                size={16}
                                className="text-muted-foreground"
                            />
                        </div>
                    )}

                    <input
                        type={type}
                        className={cn(
                            'flex h-11 w-full rounded-lg border bg-transparent px-3 py-1 text-base shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:opacity-50 md:text-sm',
                            startIcon ? 'pl-8' : '',
                            endIcon ? 'pr-8' : '',
                            error
                                ? 'border border-pink-300 shadow-custom-sm ring-4 ring-pink-300 ring-opacity-10'
                                : 'border-[#D0D5DD] dark:border-primary-800',
                            className,
                        )}
                        ref={ref}
                        {...props}
                    />
                    {EndIcon && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 transform cursor-pointer">
                            <EndIcon
                                size={18}
                                className="text-muted-foreground"
                                onClick={onIconClick}
                            />
                        </div>
                    )}
                </div>
                {error && (
                    <p className="text-sm text-red-500">
                        {typeof error === 'string' ? error : error.message}
                    </p>
                )}
            </div>
        );
    },
);
Input.displayName = 'Input';

export { Input };
