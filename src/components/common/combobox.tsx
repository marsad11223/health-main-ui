import * as React from 'react';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
    Command,
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/ui/command';
import { Button } from '@/components/ui/button';

export type ComboboxOption = {
    value: string;
    label: string;
};

type Props = {
    options: ComboboxOption[];
    value?: string;
    onValueChange: (value: string) => void;
    onSearchChange?: (search: string) => void;
    placeholder?: string;
    emptyMessage?: string;
    searchPlaceholder?: string;
    className?: string;
};

const Combobox = ({
    options,
    value,
    onValueChange,
    onSearchChange,
    placeholder = 'Select an option...',
    emptyMessage = 'No results found.',
    searchPlaceholder = 'Search...',
    className,
}: Props) => {
    const [open, setOpen] = React.useState(false);
    const inputRef = React.useRef<HTMLInputElement>(null);

    // Focus input when dialog opens
    React.useEffect(() => {
        if (open && inputRef.current) {
            const timer = setTimeout(() => {
                inputRef.current?.focus();
            }, 100); // Increased delay to ensure dialog is mounted
            return () => clearTimeout(timer);
        }
    }, [open]);

    return (
        <>
            <Button
                variant="outline"
                role="combobox"
                className={cn('w-full justify-between', className)}
                onClick={() => setOpen(true)}
            >
                {value
                    ? options.find((option) => option.value === value)?.label ||
                      placeholder
                    : placeholder}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
            <CommandDialog open={open} onOpenChange={setOpen}>
                <Command>
                    <CommandInput
                        ref={inputRef}
                        placeholder={searchPlaceholder}
                        className="h-9"
                        onValueChange={onSearchChange}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') e.preventDefault();
                            if (e.key === 'Escape') setOpen(false);
                        }}
                    />
                    <CommandList>
                        <CommandEmpty>{emptyMessage}</CommandEmpty>
                        <CommandGroup>
                            {options.map((option) => (
                                <CommandItem
                                    key={option.value}
                                    value={option.value}
                                    onSelect={() => {
                                        onValueChange(option.value);
                                        setOpen(false);
                                    }}
                                >
                                    {option.label}
                                    <Check
                                        className={cn(
                                            'ml-auto h-4 w-4',
                                            value === option.value
                                                ? 'opacity-100'
                                                : 'opacity-0',
                                        )}
                                    />
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </CommandDialog>
        </>
    );
};

export default Combobox;
