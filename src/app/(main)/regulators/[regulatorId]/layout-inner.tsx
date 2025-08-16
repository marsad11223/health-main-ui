'use client';
import DashboardHeader from '@/components/features/dashboard/dashboard-header';
import { useAuth } from '@/hooks/use-auth';
import { ROUTES } from '@/lib/constants/routes';
import { useMemo } from 'react';

const NAV_LINKS = [
    {
        title: 'Home',
        href: ROUTES.regulator.dashboard('1').home,
        activeMatch: ROUTES.regulator.dashboard('1').home,
    },
    {
        title: 'Users & Roles Management',
        href: ROUTES.regulator.dashboard('1').userRoles,
        activeMatch: ROUTES.regulator.dashboard('1').userRoles,
    },
    {
        title: 'Regulator Settings',
        href: ROUTES.regulator.dashboard('1').regulatorSettings,
        activeMatch: ROUTES.regulator.dashboard('1').regulatorSettings,
    },
    {
        title: 'License Management',
        href: ROUTES.regulator.dashboard('1').licenseManagement
            .healthProfessionals,
        activeMatch:
            ROUTES.regulator.dashboard('1').licenseManagement
                .healthProfessionals,
    },
];

export default function LayoutInner() {
    const { handleLogout } = useAuth();
    const PROFILE_LINKS = useMemo(
        () => [
            {
                title: 'Profile',
                href: ROUTES.regulator.dashboard('1').account.me,
            },
            {
                title: 'Organization',
                href: ROUTES.regulator.dashboard('1').account.organization,
            },
            {
                title: 'Logout',
                href: '/',
                onClick: handleLogout,
            },
        ],
        [handleLogout],
    );
    return (
        <DashboardHeader
            navLinks={NAV_LINKS}
            profileLinks={PROFILE_LINKS}
            notificationLink={
                ROUTES.regulator.dashboard('1').notification.notifications
            }
        />
    );
}
