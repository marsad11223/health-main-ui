'use client';

import { useState } from 'react';
import { SearchInput } from '@/components/common/search-input';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import React from 'react';
import { usePathname } from 'next/navigation';
import Tabs from '@/components/common/layout-tabs';
import { TABS } from '../tabs';

export default function HealthLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const pathname = usePathname();
    const [showAdd, setShowAdd] = useState(false);
    // Extract filters dynamically
    const activeTab: string = `${pathname.split('/').pop()}`;

    const currentTab = TABS.find((tab) =>
        tab.key === activeTab ? tab.Modal : null,
    );
    const Modal: any = currentTab?.Modal || null;

    return (
        <div className="container pt-4 md:pt-10">
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-2xl font-bold">
                        Health Professional Settings
                    </h1>
                    <p className="font-medium text-gray-500 md:font-semibold">
                        Configure Universal settings
                    </p>
                </div>

                <div className="flex items-center justify-end gap-4">
                    {activeTab !== 'insurance' && (
                        <>
                            <Button
                                className="hidden sm:flex"
                                onClick={() => setShowAdd(true)}
                            >
                                <Plus strokeWidth={2.5} />
                                <span>Add</span>
                            </Button>
                        </>
                    )}
                </div>
            </div>
            <div className="mt-4 flex flex-col justify-between lg:flex-row lg:items-start">
                <Tabs TABS={TABS} />

                <Button
                    className="my-3 flex sm:hidden"
                    size={'sm'}
                    onClick={() => setShowAdd(true)}
                >
                    <Plus strokeWidth={2.5} />
                    <span>Add</span>
                </Button>

                <div className="flex flex-row gap-4">
                    <div className="w-full">
                        <SearchInput
                            className={`bg-white md:min-w-48 lg:min-w-80 ${activeTab === 'facilities' ? 'h-11' : 'h-9'}`}
                            debounceTime={1000}
                        />
                    </div>
                </div>
            </div>

            <div className="mt-4 w-full">{children}</div>

            {Modal && (
                <Modal
                    title={currentTab?.modalTitle}
                    open={showAdd}
                    onOpenChange={setShowAdd}
                />
            )}
        </div>
    );
}
