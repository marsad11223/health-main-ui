'use client';
import DashboardHeader from '@/components/features/dashboard/dashboard-header';
import { useAuth } from '@/hooks/use-auth';
import { ROUTES } from '@/lib/constants/routes';
import { LogOut, Settings } from 'lucide-react';

const NAV_LINKS = [
    {
        title: 'Dashboard',
        href: ROUTES.professionals.dashboard('1').home,
        activeMatch: ROUTES.professionals.dashboard('1').home,
    },
    {
        title: 'My Profile',
        href: ROUTES.professionals.dashboard('1').profile.employmentManagement,
        activeMatch:
            ROUTES.professionals.dashboard('1').profile.employmentManagement,
    },
    {
        title: 'Shift Schedule',
        href: ROUTES.professionals.dashboard('1').shift,
        activeMatch: ROUTES.professionals.dashboard('1').shift,
    },
    {
        title: 'Wallet',
        href: ROUTES.professionals.dashboard('1').afyapay.home,
        activeMatch: ROUTES.professionals.dashboard('1').afyapay.home,
    },
];

export default function LayoutInner() {
    const { handleLogout } = useAuth();

    return (
        <DashboardHeader
            navLinks={NAV_LINKS}
            profileLinks={[
                {
                    title: 'Settings',
                    href: ROUTES.professionals.dashboard('1').settings
                        .personalSettings,
                    icon: <Settings />,
                },
                {
                    title: 'Logout',
                    href: '/',
                    icon: <LogOut />,
                    onClick: handleLogout,
                },
            ]}
            chatLink={ROUTES.professionals.dashboard('1').chat}
        />
    );
}
