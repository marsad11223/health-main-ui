'use client';
import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Layout = ({ children }: { children: React.ReactElement }) => {
    const pathname = usePathname();
    const currentPath = pathname ? pathname.split('/').pop() : '';

    return (
        <section className="container">
            <h1 className="text-2xl font-bold">Health Facility Management</h1>
            <p className="font-medium text-gray-500 md:font-semibold">
                View and manage all Health Facilities
            </p>
            <div className="mt-6">
                {/* Tabs */}
                <div className="flex w-min overflow-hidden rounded-lg border bg-white">
                    <Button
                        asChild
                        className="rounded-none"
                        variant={
                            currentPath === 'overview' ? 'default' : 'ghost'
                        }
                    >
                        <Link href={'overview'}>Facility Overview</Link>
                    </Button>
                    <Button
                        asChild
                        className="rounded-none"
                        variant={
                            currentPath === 'licenses' ? 'default' : 'ghost'
                        }
                    >
                        <Link href={'licenses'}>Licenses</Link>
                    </Button>
                </div>
                <div className="pt-5">{children}</div>
            </div>
        </section>
    );
};

export default Layout;
