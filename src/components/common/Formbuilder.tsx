'use client';

import { Input } from '@/components/ui/input';
import {
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';

// Define field types
interface FieldConfig {
    name: string;
    label: string;
    placeholder: string;
    disabled?: boolean;
    type?: 'text' | 'email' | 'number' | 'url' | 'phone' | string;
    // icon?: string;
    icon?: React.ElementType;
}

interface FormSectionProps {
    form: any; // Passed from parent component
    fields: FieldConfig[];
}

export default function FormSection({ form, fields }: FormSectionProps) {
    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {fields.map((field) => (
                <FormField
                    key={field.name}
                    control={form.control}
                    name={field.name}
                    render={({ field: inputField, fieldState: { error } }) => (
                        <FormItem>
                            <FormLabel className="text-[#344054]">
                                {field.label}
                            </FormLabel>
                            <div className="relative">
                                {field?.icon && (
                                    <field.icon
                                        className="absolute left-3 top-3 text-gray-400"
                                        size={18}
                                    />
                                )}
                                <Input
                                    className={field.icon ? 'pl-10' : ''}
                                    placeholder={field.placeholder}
                                    type={field.type || 'text'}
                                    {...inputField}
                                    error={error}
                                    disabled={field?.disabled || false}
                                />
                            </div>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            ))}
        </div>
    );
}
