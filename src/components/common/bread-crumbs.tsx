'use client';

import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface Crumb {
    label: string;
    href?: string; // if no href, render as plain text (e.g., current page)
}

interface BreadcrumbProps {
    items: Crumb[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
    return (
        <nav className="flex items-center text-xs text-muted-foreground">
            <Link
                href="/"
                className="flex items-center gap-1 text-muted-foreground hover:text-primary"
            >
                <Home size={16} />
            </Link>
            {items.map((item, idx) => (
                <span className="flex items-center" key={idx}>
                    <ChevronRight size={14} className="mx-2 text-gray-400" />
                    {item.href ? (
                        <Link
                            href={item.href}
                            className="font-medium hover:underline"
                        >
                            {item.label}
                        </Link>
                    ) : (
                        <span className="text-blue-600">{item.label}</span>
                    )}
                </span>
            ))}
        </nav>
    );
}
