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
        <div className="mt-10 min-h-screen bg-[#F4F4F8] py-20">
            <LayoutInner />
            {children}
        </div>
    );
}
