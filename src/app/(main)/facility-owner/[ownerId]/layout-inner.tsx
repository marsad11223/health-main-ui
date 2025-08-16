'use client';
import DashboardHeader from '@/components/features/dashboard/dashboard-header';
import { useAuth } from '@/hooks/use-auth';
import { ROUTES } from '@/lib/constants/routes';
import { LogOut, User } from 'lucide-react';
import { useMemo } from 'react';
const NAV_LINKS = [
    {
        title: 'Home',
        href: ROUTES.facilityOwner.dashboard('1').home,
        activeMatch: '/home',
    },
    {
        title: 'User and Role Management',
        href: ROUTES.facilityOwner.dashboard('1').user,
        activeMatch: '/user',
    },
    {
        title: 'Management',
        href: '/',
        subMenu: [
            {
                title: 'Health Management',
                href: ROUTES.facilityOwner.dashboard('1').management.health
                    .health,
            },
            {
                title: 'Financial Management',
                href: ROUTES.facilityOwner.dashboard('1').management.financial
                    .contracting.home,
            },
        ],
        activeMatch: '/management',
    },
    //{
    //    title: 'Afyapay',
    //    href: ROUTES.facilityOwner.dashboard('1').afyapay.home,
    //    activeMatch: '/afyapay',
    //},
    //{
    //    title: 'Premium Services',
    //    href: ROUTES.facilityOwner.dashboard('1').premiumServices,
    //    activeMatch: '/premium-services',
    //},
];

export default function LayoutInner() {
    const { handleLogout } = useAuth();
    const PROFILE_LINKS = useMemo(
        () => [
            {
                title: 'Facility Owner',
                href: ROUTES.facility.dashboard('1').home,
                icon: <User />,
            },
            {
                title: 'Superintendent',
                href: ROUTES.facility.dashboard('1').home,
                icon: <User />,
            },
            {
                title: 'Health Professional',
                href: ROUTES.facility.dashboard('1').home,
                icon: <User />,
            },
            {
                title: 'Logout',
                href: '/',
                icon: <LogOut />,
                onClick: handleLogout,
            },
        ],
        [handleLogout],
    );

    return (
        <DashboardHeader navLinks={NAV_LINKS} profileLinks={PROFILE_LINKS} />
    );
}
