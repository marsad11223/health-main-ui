'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { routes } from './routes';

export default function SettingsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    // Determine route configuration dynamically
    const pathSegments = pathname.split('/');
    const lastSegment = pathSegments.at(-1);
    const secondLastSegment = pathSegments.at(-2);

    let endRoute = `/${lastSegment}`;
    if (/^\d+$|new/.test(lastSegment || '') && secondLastSegment) {
        endRoute = `/${secondLastSegment}`;
    }

    const { title, description } = routes[endRoute] || routes['/settings'];

    return (
        <div className="container pt-4 md:pt-10">
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-2xl font-bold">{title}</h1>
                    <p className="font-semibold text-gray-500">{description}</p>
                </div>
            </div>

            {children}
        </div>
    );
}
