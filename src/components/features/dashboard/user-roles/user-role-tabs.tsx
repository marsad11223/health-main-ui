import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Props = {
    activeTab: string;
    tabs: { key: string; value: string }[];
};

export default function UserRoleTabs({ activeTab, tabs }: Props) {
    const pathName = usePathname();
    return (
        <div className="flex gap-4 lg:gap-14">
            {tabs.map((tab) => {
                const newSearchParams = new URLSearchParams();
                newSearchParams.set('tab', tab.key);
                const newPath = `${pathName}?${newSearchParams.toString()}`;
                return (
                    <Link
                        href={newPath}
                        key={tab.key}
                        className={cn(
                            "relative font-semibold duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-transparent after:transition-all after:duration-200 after:content-[''] lg:text-lg",
                            activeTab === tab.key
                                ? 'text-primary after:bg-primary'
                                : 'text-gray-500 hover:text-primary',
                        )}
                    >
                        {tab.value}
                    </Link>
                );
            })}
        </div>
    );
}
