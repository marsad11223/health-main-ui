'use client';
import React, { useEffect, useMemo, useState } from 'react';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { debounce } from '@/lib/debounce';
import { Input } from '../ui/input';
import { Search } from 'lucide-react';

/**
 * HOW SEARCH COMPONENT WORKING
 *
 * if searchQuery is updated and searchQuery is empty
 *   remove search and page query
 * else if searchQuery is updated and searchQuery is not empty
 *   update URL with search query and remove page query
 * else
 *  do nothing.
 *
 */

export type SearchInputProps = {
    defaultValue?: string;
    debounceTime?: number;
    placeholder?: string;
    className?: string;
    onChangeValue?: (value: string) => void;
};

export const SearchInput: React.FC<SearchInputProps> = ({
    defaultValue = '',
    debounceTime = 800,
    placeholder = 'Search',
    className,
    onChangeValue,
}) => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const [search, setSearch] = useState(defaultValue);

    // Control the search value from the URL
    useEffect(() => {
        const search = searchParams.get('search') || '';
        setSearch(search);
    }, [searchParams]);

    // Update the search query in the URL
    const updateSearchParams = useMemo(
        () =>
            debounce((search: string) => {
                const params = new URLSearchParams(searchParams);

                if (search !== params.get('search') && search === '') {
                    params.delete('search');
                    params.delete('page');
                } else if (search !== params.get('search')) {
                    params.set('search', search);
                    params.delete('page');
                } else {
                    return;
                }
                router.replace(`${pathname}?${params.toString()}`);
            }, debounceTime),
        [router, pathname, searchParams, debounceTime],
    );

    // Handle the search change
    const handleSearchChange = (search: string) => {
        setSearch(search);
        updateSearchParams(search);
        onChangeValue?.(search);
    };

    return (
        <Input
            className={className}
            placeholder={placeholder}
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            startIcon={Search}
        />
    );
};
