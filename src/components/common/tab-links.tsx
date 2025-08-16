import { cn } from '@/lib/utils';

import { TabsList, TabsTrigger } from '../ui/tabs';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export interface TabLink {
    title: string;
    key: string;
    href?: string;
    count?: string;
}

interface TabLinksProps {
    tabs: TabLink[];
    className?: string;
    orientation?: 'vertical' | 'horizontal';
}

export function TabLinks({
    tabs,
    className,
    orientation = 'horizontal',
}: TabLinksProps) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    const handleTabClick = (tab: TabLink) => {
        const params = new URLSearchParams(searchParams);

        Array.from(params.keys()).forEach((key) => {
            if (key.startsWith('filter_')) {
                params.delete(key);
            }
        });

        params.delete('page');
        params.delete('search');
        params.set('tab', tab.key);
        router.replace(`${pathname}?${params.toString()}`);
    };

    return (
        <TabsList
            className={cn(
                'scrollbar-hide flex w-full items-center justify-start gap-2 gap-x-4 overflow-x-auto lg:gap-x-6',
                orientation === 'vertical' &&
                    'h-full w-auto flex-col gap-2 gap-x-0 gap-y-4 overflow-hidden overscroll-y-auto',
                className,
            )}
            aria-label="Tabs"
        >
            <>
                {tabs.map((tab) => (
                    <TabsTrigger
                        value={tab.key}
                        key={tab.title}
                        className="relative !bg-transparent pb-0.5 !shadow-none after:absolute after:bottom-0 after:h-0.5 after:w-full after:bg-transparent after:duration-200 after:content-[''] hover:text-gray-700 after:hover:bg-gray-200 data-[state=active]:text-primary data-[state=active]:after:bg-primary"
                        onClick={() => handleTabClick(tab)}
                    >
                        <div>
                            {tab.title}
                            {tab.count ? (
                                <span
                                    className={cn(
                                        true
                                            ? 'bg-primary text-white'
                                            : 'bg-gray-100 text-gray-900',
                                        'ml-auto inline-block rounded-full p-1.5 text-xs font-medium',
                                    )}
                                >
                                    {tab.count}
                                </span>
                            ) : null}
                        </div>
                    </TabsTrigger>
                ))}
            </>
        </TabsList>
    );
}
