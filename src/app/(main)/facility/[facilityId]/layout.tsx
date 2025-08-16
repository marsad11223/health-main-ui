import { Metadata } from 'next';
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
        <div className="min-h-screen bg-[#F4F4F8] pb-12 pt-32">
            <LayoutInner />
            {children}
        </div>
    );
}
