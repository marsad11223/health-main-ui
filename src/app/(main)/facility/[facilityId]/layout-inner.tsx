'use client';
import DashboardHeader from '@/components/features/dashboard/dashboard-header';
import { useAuth } from '@/hooks/use-auth';
import { ROUTES } from '@/lib/constants/routes';
import { LogOut, User } from 'lucide-react';

const NAV_LINKS = [
    {
        title: 'Home',
        href: ROUTES.facility.dashboard('1').home,
        activeMatch: '/home',
    },
    {
        title: 'Management',
        href: '/',
        subMenu: [
            {
                title: 'Health Management',
                href: ROUTES.facility.dashboard('1').management.health.health,
            },
            {
                title: 'Shift Management',
                href: ROUTES.facility.dashboard('1').management.shift,
            },
            {
                title: 'User & Role Management',
                href: ROUTES.facility.dashboard('1').management.user,
            },
            {
                title: 'Asset Management',
                href: ROUTES.facility.dashboard('1').management.assets.assets,
            },
            {
                title: 'Financial Management',
                href: ROUTES.facility.dashboard('1').management.financial
                    .contracting,
            },
        ],
        activeMatch: '/management',
    },
    //{
    //    title: 'AfyaPay',
    //    href: ROUTES.facility.dashboard('1').afyapay.home,
    //    activeMatch: '/afyapay',
    //},
    // {
    //     title: 'PayForService',
    //     href: '#',
    //     activeMatch: '/pay-for-service',
    // },
    // {
    //     title: 'Premium Services',
    //     href: '#',
    //     activeMatch: '/premium-services',
    // },
];

export default function LayoutInner() {
    const { handleLogout } = useAuth();
    const PROFILE_LINKS = [
        {
            title: 'My Profile',
            href: ROUTES.facility.dashboard('1').account.me,
            icon: <User />,
        },
        {
            title: 'Organization Profile',
            href: ROUTES.facility.dashboard('1').account.organization,
            icon: <User />,
        },
        {
            title: 'Logout',
            href: '/',
            icon: <LogOut />,
            onClick: handleLogout,
        },
    ];

    const settingsLink = ROUTES.facility.dashboard('1').settings.home;
    return (
        <DashboardHeader
            navLinks={NAV_LINKS}
            profileLinks={PROFILE_LINKS}
            settingsLink={settingsLink}
            notificationLink={ROUTES.facility.dashboard('1').notifications}
        />
    );
}
