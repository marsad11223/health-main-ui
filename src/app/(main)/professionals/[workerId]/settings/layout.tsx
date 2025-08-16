'use client';
import React from 'react';
import { TABS } from './tabs';
import Tabs from '@/components/common/layout-tabs';

export default function SettingsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="container pt-4 md:pt-10">
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-2xl font-bold">My Settings</h1>
                    <p className="font-semibold text-gray-500">
                        Manage your settings and preferences here
                    </p>
                </div>
            </div>
            <div className="mt-10">
                <Tabs TABS={TABS} />
            </div>
            {children}
        </div>
    );
}
