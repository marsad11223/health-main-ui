import React, { ReactNode } from 'react';
import {
    Command,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/ui/command';
import { cn } from '@/lib/utils';
import { Check, XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SearchComboBoxProps<T> {
    data: T[];
    setEmployees: (employees: any) => void;
    placeholder?: string;
    emptyMessage: string;
    onSearch: (search: string) => void;
    onSelectItem: (item: T) => void;
    renderItem: (item: T) => ReactNode;
    isSelected?: (item: T) => boolean;
    query: string;
    setQuery: (query: string) => void;
}

export function SearchComboBox<T>({
    data,
    setEmployees,
    placeholder = 'Search',
    query,
    setQuery,
    onSearch,
    onSelectItem,
    renderItem,
    isSelected = () => false,
}: SearchComboBoxProps<T>) {
    const onClear = () => {
        setEmployees([]);
        setQuery('');
    };
    console.log('query', query);

    return (
        <Command className="relative w-full">
            <CommandInput
                placeholder={placeholder}
                className="h-9"
                value={query}
                onValueChange={(value) => {
                    setQuery(value);
                    onSearch(value);
                }}
                clearable
                onClear={onClear}
            />

            <Button
                className="absolute -top-9 right-0 z-10 size-9 rounded-full"
                size={'icon'}
            >
                <XIcon />
            </Button>

            <CommandList className="w-full">
                <CommandGroup className="w-full">
                    {data.map((item, index) => (
                        <CommandItem
                            value={item as any}
                            key={index}
                            onSelect={() => onSelectItem(item)}
                            className="hover:bg-white"
                        >
                            {renderItem(item)}
                            <Check
                                className={cn(
                                    'ml-auto transition-opacity',
                                    isSelected(item)
                                        ? 'opacity-100'
                                        : 'opacity-0',
                                )}
                            />
                        </CommandItem>
                    ))}
                </CommandGroup>
            </CommandList>
        </Command>
    );
}
