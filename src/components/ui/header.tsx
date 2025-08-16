import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import React, { Suspense } from 'react';
import { HealthProLogo, MinistryOfHealthLogo } from '@/assets/svgs';

type HeaderProps = {
    hideNavigation?: boolean;
    borderBottom?: boolean;
};

const getSubdomain = (host: string) => {
    const parts = host.split('.');
    return parts.length > 1 ? parts[0] : null;
};

const getLoginRoute = (): string | null => {
    let basePath: string | null = '';
    if (typeof window !== 'undefined') {
        basePath = getSubdomain('facility-owner-healthpro.dha.go.ke');
    }
    return basePath;
};

function HeaderContent({ hideNavigation, borderBottom }: HeaderProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const path = searchParams.get('path');
    const basePath: string | null = getLoginRoute();
    const loginRoute = '/login';

    return (
        <header
            className={`w-full bg-white dark:bg-gray-900 ${borderBottom && 'border-b border-[#D0D5DD]'}`}
        >
            <div className="mx-auto max-w-7xl px-4">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center gap-1 sm:gap-4">
                        <MinistryOfHealthLogo className="hidden h-7 sm:block md:h-9 xl:h-11" />
                        <div className="hidden h-7 w-px bg-gray-300 sm:block md:h-9 xl:h-11"></div>
                        <HealthProLogo className="h-4 w-20 sm:w-full lg:h-5 xl:h-6" />
                    </div>

                    <div className="flex items-center space-x-4">
                        {!hideNavigation && (
                            <div className="flex items-center space-x-1 sm:space-x-3">
                                {basePath === 'facility-owner-healthpro' ? (
                                    <>
                                        <Button
                                            variant={
                                                !path ? 'outline' : 'default'
                                            }
                                            className={`${path === 'register' ? 'hidden' : ''} h-4 rounded-full px-4 text-xs sm:h-10 sm:px-10 sm:text-sm`}
                                            onClick={() =>
                                                router.push(`/login`)
                                            }
                                        >
                                            Sign In
                                        </Button>
                                        <Button
                                            className={`h-4 rounded-full px-4 text-xs sm:h-10 sm:px-10 sm:text-sm`}
                                            onClick={() => {
                                                router.push(`/register`);
                                            }}
                                        >
                                            Register
                                        </Button>
                                    </>
                                ) : (
                                    <>
                                        <Button
                                            variant={'outline'}
                                            className="rounded-full"
                                            onClick={() =>
                                                router.push(loginRoute)
                                            }
                                        >
                                            Sign In
                                        </Button>
                                        {basePath === 'moh-healthpro' && (
                                            <Button
                                                className="rounded-full"
                                                onClick={() =>
                                                    router.push(
                                                        `/${basePath?.replace('-healthpro', '')}/activation`,
                                                    )
                                                }
                                            >
                                                Activation
                                            </Button>
                                        )}
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}

export default function Header(props: HeaderProps) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <HeaderContent {...props} />
        </Suspense>
    );
}
