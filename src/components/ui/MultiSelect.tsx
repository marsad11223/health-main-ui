import { RegulatorsSettingsSchema } from '@/lib/constants/schema';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { useEffect, useState } from 'react';
import { UseFormSetValue } from 'react-hook-form';

interface InputProps {
    id: string;
    label: string;
    options?: string[];
    registerName: string;
    defaultValue?: string[];
}

interface MultiSelectProps {
    input: InputProps;
    error: string | undefined;
    setValue: UseFormSetValue<RegulatorsSettingsSchema>;
}

function MultiSelect({ input, error, setValue }: MultiSelectProps) {
    const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

    const toggleOption = (option: string) => {
        const updatedOptions = selectedOptions?.includes(option)
            ? selectedOptions?.filter((o) => o !== option)
            : [...selectedOptions, option];

        setSelectedOptions(updatedOptions);
        setValue(
            input.registerName as keyof RegulatorsSettingsSchema,
            updatedOptions as any,
        );
    };

    useEffect(() => {
        const formValue = input.defaultValue || []; // Get the initial value for the field
        setSelectedOptions(formValue);
        setValue(
            input.registerName as keyof RegulatorsSettingsSchema,
            formValue as any,
        ); // Ensure the form is also updated
    }, [input.defaultValue, input.registerName, setValue]);

    return (
        <div key={input.id} className="z-90 mb-4">
            <label
                htmlFor={input.id}
                className="block text-sm font-medium text-gray-700"
            >
                {input.label}
            </label>
            <DropdownMenu.Root>
                <DropdownMenu.Trigger className="w-full rounded border border-gray-300 bg-white p-2 text-left">
                    {selectedOptions.length > 0
                        ? selectedOptions?.join(', ')
                        : 'Select options...'}
                </DropdownMenu.Trigger>

                <DropdownMenu.Content
                    className="min-w-[400px] rounded-lg bg-white p-2 shadow-md"
                    sideOffset={2}
                    style={{ zIndex: 1000 }}
                >
                    <>
                        {(input.options ?? []).map((option, idx) => (
                            <DropdownMenu.Item
                                key={idx}
                                className={`z-90 mb-1 flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2 ${
                                    selectedOptions.includes(option)
                                        ? 'bg-blue-100 text-blue-600'
                                        : 'hover:bg-gray-100'
                                }`}
                                onClick={() => toggleOption(option)}
                            >
                                {/* Checkbox UI */}
                                <span
                                    className={`h-4 w-4 rounded-sm border border-gray-300 ${
                                        selectedOptions.includes(option)
                                            ? 'bg-blue-500'
                                            : 'bg-white'
                                    }`}
                                ></span>
                                {option}
                            </DropdownMenu.Item>
                        ))}
                    </>
                </DropdownMenu.Content>
                <span className="mt-1 text-sm text-red-500">{error}</span>
            </DropdownMenu.Root>
        </div>
    );
}

export default MultiSelect;
