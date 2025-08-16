import React, { useCallback, useRef, useState } from 'react';
import Link from 'next/link'; // Adjust this import based on your routing library
import { cn } from '@/lib/utils';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { ChevronsLeft, ChevronsRight } from 'lucide-react';

interface Tab {
    key: string;
    title: string;
    route: string;
}

interface LayoutTabsProps {
    TABS: Tab[];
}

const LayoutTabs: React.FC<LayoutTabsProps> = ({ TABS }) => {
    const pathname = usePathname();
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isAtStart, setIsAtStart] = useState(true);
    const [isAtEnd, setIsAtEnd] = useState(false);

    const searchParams = useSearchParams();
    const { replace } = useRouter();
    const activeTab: string = `${pathname.split('/').pop()}`;

    useEffect(() => {
        const params = new URLSearchParams(searchParams);
        [...params.keys()].forEach((key) => {
            if (key.startsWith('filter_')) {
                params.delete(key);
            }
        });
        replace(`${pathname}?${params.toString()}`);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activeTab]);

    const updateScrollIndicators = useCallback(() => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            setIsAtStart(scrollLeft <= 0);
            setIsAtEnd(scrollLeft + clientWidth >= scrollWidth - 1); // small offset to fix float issues
        }
    }, []);

    const scrollTabs = useCallback((direction: 'left' | 'right') => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -200 : 200,
                behavior: 'smooth',
            });
        }
    }, []);

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        updateScrollIndicators(); // On mount

        el.addEventListener('scroll', updateScrollIndicators);
        window.addEventListener('resize', updateScrollIndicators);

        return () => {
            el.removeEventListener('scroll', updateScrollIndicators);
            window.removeEventListener('resize', updateScrollIndicators);
        };
    }, [updateScrollIndicators]);

    return (
        <div className="relative my-5 w-full lg:my-0 lg:w-8/12">
            {/* Left Arrow (only if not at start) */}
            {!isAtStart && (
                <div className="absolute left-0 top-0 h-[90%] w-20 rounded-full bg-gradient-to-r from-gray-100 via-gray-100/70 to-transparent">
                    <button
                        className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/70 p-1 shadow backdrop-blur-lg md:hidden"
                        onClick={() => scrollTabs('left')}
                    >
                        <ChevronsLeft className="h-4 w-4" />
                    </button>
                </div>
            )}

            {/* Scrollable Tabs */}
            <div
                ref={scrollRef}
                className="scrollbar-hide flex w-full gap-4 overflow-x-auto scroll-smooth whitespace-nowrap md:gap-6"
            >
                {TABS?.map((tab, index) => (
                    <Link
                        key={`${tab.key}-${index}`}
                        className={cn(
                            'inline-flex h-8 items-center justify-center bg-muted text-sm',
                            activeTab === tab.key
                                ? 'border-b-2 border-primary text-primary'
                                : 'text-gray-500 hover:text-primary',
                        )}
                        href={tab.route}
                    >
                        {tab.title}
                    </Link>
                ))}
            </div>

            {/* Right Arrow (only if not at end) */}
            {!isAtEnd && (
                <div className="absolute right-0 top-0 h-[90%] w-20 rounded-full bg-gradient-to-l from-gray-100 via-gray-100/70 to-transparent">
                    <button
                        className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-1 shadow backdrop-blur-sm md:hidden"
                        onClick={() => scrollTabs('right')}
                    >
                        <ChevronsRight className="h-4 w-4" />
                    </button>
                </div>
            )}
        </div>
    );
};

export default LayoutTabs;
