'use client';
import { cn } from '@/lib/utils';

export type InputType =
    | 'text'
    | 'email'
    | 'password'
    | 'number'
    | 'tel'
    | 'url'
    | 'search'
    | 'date'
    | 'time'
    | 'datetime-local'
    | 'checkbox'
    | 'radio'
    | 'select'
    | 'month'
    | 'textarea';

export type IconPosition = 'start' | 'end';

export type SelectOption = {
    value: string;
    label: string;
    disabled?: boolean;
};

export type InputValue<T extends InputType> = T extends 'checkbox'
    ? boolean | string[]
    : T extends 'number'
      ? number
      : T extends 'select'
        ? string | string[]
        : string;

export interface FormInputProps<T extends InputType> {
    id: string;
    name: string;
    type: T;
    label?: string;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    error?: string;
    className?: string;
    options?: SelectOption[];
    min?: number | string;
    max?: number | string;
    step?: number;
    pattern?: string;
    labelClasses?: string;
    autoComplete?: string;
    multiple?: boolean;
    rows?: number; // Number of rows for textarea
    onSearch?: (searchTerm: string) => void;
    showIcon?: boolean;
    iconPosition?: IconPosition;
    icon?: React.ReactNode;
    defaultValue?: string;
}

const FormInputComponent = <T extends InputType>({
    id,
    type,
    label,
    placeholder,
    required = false,
    disabled = false,
    error = '',
    className = '',
    min,
    max,
    step,
    pattern,
    labelClasses = 'font-medium text-gray-700',
    autoComplete = 'off',
    rows = 3, // Default rows for textarea
    showIcon = false,
    iconPosition = 'start',
    icon,
    defaultValue,
    ...props
}: FormInputProps<T>) => {
    const baseInputClasses = `
    w-full border p-3 placeholder:text-base
    focus:outline-none rounded-lg relative z-0
    disabled:bg-gray-100 disabled:cursor-not-allowed
    ${error ? 'border border-pink-300 ring-4 ring-pink-300 ring-opacity-10 shadow-custom-sm' : 'border-[#D0D5DD] dark:border-primary-800'}
    ${className}
  `;

    return (
        <div className="flex-1 space-y-1">
            {label && (
                <label
                    htmlFor={id}
                    className={`block text-sm dark:text-gray-100 ${labelClasses}`}
                >
                    {label}
                    {required && <span className="ml-1 text-red-500">*</span>}
                </label>
            )}
            <div
                className={`relative flex items-center ${showIcon ? 'gap-2' : ''}`}
            >
                {showIcon && iconPosition === 'start' && (
                    <span className="absolute left-3 z-10 flex items-center">
                        {icon}
                    </span>
                )}
                {type === 'textarea' ? (
                    <textarea
                        id={id}
                        placeholder={placeholder}
                        disabled={disabled}
                        required={required}
                        rows={rows}
                        className={cn(baseInputClasses, 'resize-none')}
                        {...props}
                    />
                ) : (
                    <input
                        type={type}
                        id={id}
                        placeholder={placeholder}
                        disabled={disabled}
                        required={required}
                        min={min}
                        max={max}
                        step={step}
                        defaultValue={defaultValue}
                        pattern={pattern}
                        className={cn(
                            baseInputClasses,
                            showIcon && iconPosition === 'start' ? 'pl-10' : '',
                            showIcon && iconPosition === 'end' ? 'pr-10' : '',
                            type !== 'textarea' ? 'h-[44px]' : '',
                        )}
                        autoComplete={autoComplete}
                        {...props}
                    />
                )}
                {showIcon && iconPosition === 'end' && (
                    <span className="absolute right-3 z-10 flex items-center">
                        {icon}
                    </span>
                )}
            </div>
            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
        </div>
    );
};

export default FormInputComponent;
