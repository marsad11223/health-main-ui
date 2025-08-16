import { Metadata } from 'next';
import { Suspense } from 'react';
import LayoutInner from './layout-inner';

export const metadata: Metadata = {
    title: 'HealthPro | Dashboard',
    other: {
        'theme-color': '#36a5a6',
    },
};

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense>
            <div className="mt-16 min-h-[100vh] bg-[#F4F4F8] py-8">
                <LayoutInner />
                {children}
            </div>
        </Suspense>
    );
}
