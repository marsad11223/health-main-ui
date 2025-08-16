'use client';
import DashboardHeader from '@/components/features/dashboard/dashboard-header';
import { useAuth } from '@/hooks/use-auth';
import { ROUTES } from '@/lib/constants/routes';
import { LogOut } from 'lucide-react';

const NAV_LINKS = [
    {
        title: 'Dashboard',
        href: ROUTES.moh.dashboard('1').home,
        activeMatch: ROUTES.moh.dashboard('1').home,
    },
    {
        title: 'Regulators',
        href: ROUTES.moh.dashboard('1').regulators,
        activeMatch: ROUTES.moh.dashboard('1').regulators,
    },
    {
        title: 'Facilities',
        href: ROUTES.moh.dashboard('1').facilities,
        activeMatch: ROUTES.moh.dashboard('1').facilities,
    },
    {
        title: 'Professionals',
        href: ROUTES.moh.dashboard('1').professionals,
        activeMatch: ROUTES.moh.dashboard('1').professionals,
    },
    {
        title: 'Programs',
        href: '/',
        subMenu: [
            {
                title: 'UHC Devices',
                href: ROUTES.moh.dashboard('1').programs.uhc.devices,
            },
        ],
        activeMatch: '/programs',
    },
    {
        title: 'Universal Settings',
        href: ROUTES.moh.dashboard('1').universalSettings,
        activeMatch: ROUTES.moh.dashboard('1').universalSettings,
    },
    {
        title: 'User Management',
        href: ROUTES.moh.dashboard('1').userManagement,
        activeMatch: ROUTES.moh.dashboard('1').userManagement,
    },
];

export default function LayoutInner() {
    const { handleLogout } = useAuth();

    return (
        <DashboardHeader
            navLinks={NAV_LINKS}
            notificationLink={ROUTES.moh.dashboard('1').notifications}
            profileLinks={[
                {
                    title: 'Logout',
                    href: '/',
                    icon: <LogOut />,
                    onClick: handleLogout,
                },
            ]}
        />
    );
}
