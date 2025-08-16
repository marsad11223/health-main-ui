'use client';

import { Suspense } from 'react';
import Image from 'next/image';
import Header from '@/components/ui/header';
import Card from './card';
import { Button } from '@/components/ui/button';
import { MoveLeftIcon, MoveRightIcon } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setRegistrationRole } from '@/store/api-slices/auth/registeration-slice';
import { RootState } from '@/store/store';

function AuthNavContent() {
    const router = useRouter();
    const dispatch = useDispatch();
    const searchParams = useSearchParams();

    const role = useSelector(
        (state: RootState) => state.registerationAuth.role,
    );
    const path = searchParams.get('path') || '';

    const handleRoleSelect = (role: string) => {
        dispatch(setRegistrationRole(role));
    };

    const content: any = {
        login: {
            title: 'Select Role',
            details: `Welcome back, Select your role to continue managing your healthcare services 
                with HealthPro`,
        },
        register: {
            title: 'Select Role',
            details: `Select your role to continue with the register and begin managing your healthcare services with HealthPro`,
        },
    };

    return (
        <>
            <Header hideNavigation={true} />
            <div className="container w-full overflow-hidden bg-white px-5 py-8">
                <section>
                    <p className="text=-[#333333] text-[36px] font-bold">
                        {content[path]?.title}
                    </p>
                    <span className="text-[18px] text-[#333333] opacity-70">
                        {content[path]?.details}
                    </span>
                    <div className="relative mt-20 h-full overflow-visible rounded-lg">
                        <Image
                            src="/auth/nav-background.svg"
                            alt="login image"
                            className="absolute inset-0 h-full overflow-visible rounded-xl object-cover"
                            fill
                        />
                        <div className="inset-0 flex w-full flex-col items-center justify-center space-x-0 space-y-10 md:flex-row md:space-x-20 md:space-y-0">
                            <Card
                                title="Organization Owner"
                                description="If you own or manage a healthcare facility, choose this option to register your facility and manage your services."
                                imageSrc="/auth/facility-owner-card-img-2.svg"
                                toolTipText="As the Organization Owner, you have ultimate authority to manage multiple facilities within your organization. This includes adding, facilities, assigning administrators as well as performing all actions available to Organization Admins."
                                isSelected={role === 'Organization Owner'}
                                onClick={() =>
                                    handleRoleSelect('Organization Owner')
                                }
                            />
                            <Card
                                title="Organization Admin"
                                description="If you're an Admin managing the organization for the Facility Owner, choose this option to register your facility and manage services."
                                toolTipText="As an Organization Admin, you help manage all facilities within the organization. You have authority to oversee operations, users, and resources across multiple facilities, supporting the Organization Owner in maintaining the Organization."
                                imageSrc="/auth/facility-owner-card-img.svg"
                                isSelected={role === 'Organization Admin'}
                                onClick={() =>
                                    handleRoleSelect('Organization Admin')
                                }
                            />
                        </div>
                    </div>
                    <div className="mt-20 flex w-full justify-between md:mt-2">
                        <Button
                            variant={'outline'}
                            className="rounded-full"
                            onClick={() => router.back()}
                        >
                            <MoveLeftIcon className="mr-2 h-4 w-4" />
                            Back
                        </Button>
                        <Button
                            className="rounded-full"
                            disabled={!role}
                            onClick={() =>
                                router.push(`/facility-owner/id-verification`)
                            }
                        >
                            Next
                            <MoveRightIcon className="ml-2 h-4 w-4" />
                        </Button>
                    </div>
                </section>
            </div>
        </>
    );
}

export default function AuthNav() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <AuthNavContent />
        </Suspense>
    );
}
