'use client';

import { Button } from '@/components/ui/button';
import React, { useState } from 'react';

import { ROUTES } from '@/lib/constants/routes';
import { useRouter } from 'next/navigation';

export default function AccountLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'profile' | 'organization'>(
        'profile',
    );

    const handleTabClick = (tab: 'profile' | 'organization', route: string) => {
        setActiveTab(tab);
        router.push(route);
    };
    return (
        <>
            <section className="mt-10">
                <div>
                    <Button
                        className={`h-8 rounded-r-none px-10`}
                        variant={
                            activeTab === 'profile' ? 'default' : 'outline'
                        }
                        onClick={() =>
                            handleTabClick(
                                'profile',
                                ROUTES.facilityOwner.dashboard('1').settings
                                    .account.me,
                            )
                        }
                    >
                        My Profile
                    </Button>
                    <Button
                        className={`h-8 rounded-l-none px-10`}
                        variant={
                            activeTab === 'organization' ? 'default' : 'outline'
                        }
                        onClick={() =>
                            handleTabClick(
                                'organization',
                                ROUTES.facilityOwner.dashboard('1').settings
                                    .account.organization,
                            )
                        }
                    >
                        Organization profile
                    </Button>
                </div>
            </section>
            {children}
        </>
    );
}
