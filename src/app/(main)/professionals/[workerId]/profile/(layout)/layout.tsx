import ProfileTabs from '@/components/features/professionals/profile/tabs';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'HealthPro | Dashboard',
    other: {
        'theme-color': '#36a5a6',
    },
};

export default function ProfileLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="container mx-auto py-8">
            <h1 className="mb-4 text-2xl font-semibold">My Profile</h1>
            <ProfileTabs />
            <div className="mt-6">{children}</div>
        </div>
    );
}
