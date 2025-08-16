'use client';
//import { Metadata } from 'next';
import { ROUTES } from '@/lib/constants/routes';
import { LogOut, User } from 'lucide-react';
import DashboardHeader from '@/components/features/dashboard/dashboard-header';
import { useAuth } from '@/hooks/use-auth';

//export const metadata: Metadata = {
//    title: 'HealthPro | Dashboard',
//    other: {
//        'theme-color': '#36a5a6',
//    },
//};

const NAV_LINKS = [
    {
        title: 'Home',
        href: ROUTES.facilityOwner.dashboard('1').home,
        activeMatch: '/home',
    },

    {
        title: 'Management',
        href: '/',
        subMenu: [
            {
                title: 'Facility Management',
                href: ROUTES.facilityOwner.dashboard('1').management.facility,
            },
            {
                title: 'Personnel Management',
                href: ROUTES.facilityOwner.dashboard('1').management.personnel
                    .health,
            },
            {
                title: 'Assets Management',
                href: ROUTES.facilityOwner.dashboard('1').management.assets
                    .assets,
            },
            {
                title: 'Financial Management',
                href: ROUTES.facilityOwner.dashboard('1').management.financial
                    .contracting.home,
            },
            {
                title: 'User and Role Management',
                href: ROUTES.facilityOwner.dashboard('1').user,
            },
        ],
        activeMatch: '/management',
    },
    // {
    //     title: 'Afyapay',
    //     href: ROUTES.facilityOwner.dashboard('1').afyapay.home,
    //     activeMatch: '/afyapay',
    // },
    // {
    //     title: 'Premium Services',
    //     href: ROUTES.facilityOwner.dashboard('1').home, // Change this to the correct route when needed -> ROUTES.facilityOwner.dashboard('1').premiumServices
    //     activeMatch: '/premium-services',
    // },
];

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { handleLogout } = useAuth();
    const PROFILE_LINKS = [
        {
            title: 'My Profile',
            href: ROUTES.facilityOwner.dashboard('1').account.me,
            icon: <User />,
        },
        {
            title: 'Organization Profile',
            href: ROUTES.facilityOwner.dashboard('1').account.organization,
            icon: <User />,
        },

        {
            title: 'Logout',
            href: '/',
            icon: <LogOut />,
            onClick: handleLogout,
        },
    ];
    const settingsLink = ROUTES.facilityOwner.dashboard('1').settings.home;

    return (
        <div className="min-h-screen bg-[#F4F4F8] py-24">
            <DashboardHeader
                navLinks={NAV_LINKS}
                profileLinks={PROFILE_LINKS}
                settingsLink={settingsLink}
                notificationLink={
                    ROUTES.facilityOwner.dashboard('1').notifications
                }
            />
            {children}
        </div>
    );
}
