// components/Tabs.tsx
import { Button } from '@/components/ui/button';

interface Tab {
    label: string;
    value: string;
    disabled?: boolean;
}

interface TabsProps {
    tabs: Tab[];
    activeTab: string;
    onTabChange: (value: string) => void;
}

const FilterTabs: React.FC<TabsProps> = ({ tabs, activeTab, onTabChange }) => {
    return (
        <div className="my-4 overflow-x-auto">
            <div className="inline-flex whitespace-nowrap rounded-md border bg-white md:inline-block">
                {tabs.map((tab) => (
                    <Button
                        key={tab.value}
                        variant={activeTab === tab.value ? 'default' : 'ghost'}
                        disabled={tab.disabled}
                        onClick={() => onTabChange(tab.value)}
                        className="rounded-none first:rounded-l-md last:rounded-r-md active:bg-gray-300"
                    >
                        {tab.label}
                    </Button>
                ))}
            </div>
        </div>
    );
};

export default FilterTabs;
