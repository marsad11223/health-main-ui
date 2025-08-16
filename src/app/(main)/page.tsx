'use client';
import { Button } from '@/components/ui/button';
import React from 'react';
import Image from 'next/image';
import { Mail, MapPin } from 'lucide-react';
import Header from '@/components/ui/header';
import { HealthProLogo, MinistryOfHealthLogo } from '@/assets/svgs';
export default function HomePage() {
    return (
        <>
            <Header />
            <main className="bg-white px-5 dark:bg-gray-900">
                <section className="mx-auto max-w-7xl rounded-xl py-10">
                    <div className="grid-cols-2 gap-12 sm:grid">
                        <div className="self-center">
                            <div className="max-w-lg text-4xl font-semibold !leading-snug lg:text-5xl">
                                <span className="text-primary">Empowering</span>{' '}
                                Healthcare in Kenya with{' '}
                                <span className="text-tertiary">HealthPro</span>
                            </div>
                            <p className="mt-4 w-full font-medium lg:max-w-md">
                                Manage health professionals and facilities with
                                ease using tibERbu HealthPro™—the all-in-one
                                solution for quality healthcare services.
                            </p>
                            <Button
                                variant={'default'}
                                className="mt-10 rounded-full"
                            >
                                Get Started
                            </Button>
                        </div>
                        <div className="hidden grid-cols-2 gap-4 sm:block lg:grid">
                            <div className="self-center">
                                <Image
                                    src="/home/home-1.svg"
                                    alt={'doctor signing a document'}
                                    height={500}
                                    width={500}
                                    className="rounded-lg object-cover"
                                />
                            </div>
                            <div className="hidden space-y-4 lg:block">
                                <Image
                                    src="/home/home-2.svg"
                                    alt={'nurse smiling'}
                                    height={500}
                                    width={500}
                                    className="rounded-lg object-cover"
                                />
                                <Image
                                    src="/home/home-3.svg"
                                    alt={'female doctor smiling'}
                                    height={184}
                                    width={235}
                                    className="aspect-[4/3] rounded-lg object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl py-20">
                    <div className="items-center gap-8 md:flex">
                        <div className="grow">
                            <p className="text-sm font-semibold tracking-[0.5em] text-primary dark:text-primary-200 md:text-base">
                                ABOUT HEALTH PRO
                            </p>
                            <h2 className="mt-4 text-5xl font-semibold text-tertiary md:text-6xl">
                                HealthPro
                            </h2>
                            <p className="text-medium mt-4 text-xl md:text-2xl">
                                HealthPro is a comprehensive management system
                                designed to streamline the administration of
                                healthcare professionals and facilities in
                                Kenya.
                            </p>
                            <p className="mt-4 font-medium">
                                It provides a central hub for data on healthcare
                                workers and institutions, simplifying processes
                                for professionals, regulatory bodies, and the
                                Ministry of Health. HealthPro ensures efficient,
                                reliable, and up-to-date management of
                                healthcare resources.
                            </p>
                        </div>
                        <div className="mt-8 flex w-full min-w-72 justify-center md:mt-0 md:block md:max-w-md">
                            <Image
                                src={'/images/landing/about.png'}
                                alt="about healthpro"
                                height={500}
                                width={500}
                                className="max-w-80 md:w-full md:max-w-none"
                            />
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl py-20">
                    <div className="flex justify-between overflow-hidden rounded-3xl bg-primary-100">
                        <Image
                            src="/home/doctor.svg"
                            alt=""
                            className="hidden rounded-bl-xl object-contain pt-16 lg:inline-block"
                            width={400}
                            height={500}
                        />
                        <div className="m-12 max-w-md self-center lg:mr-28">
                            <h2 className="text-3xl font-semibold text-primary lg:text-4xl">
                                HealthPro for Health Professionals
                            </h2>
                            <p className="mt-4 leading-relaxed lg:mt-8">
                                HealthPro offers healthcare professionals a
                                convenient way to manage their licenses, track
                                their educational progress, and access CPD
                                events. The system provides an intuitive
                                platform for scheduling appointments,
                                maintaining professional profiles, and using
                                telemedicine to treat patients.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl py-20">
                    <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                        <div className="space-y-5 self-center md:max-w-xl">
                            <MinistryOfHealthLogo className="h-7 md:h-9 xl:h-11" />
                            <h2 className="text-3xl font-semibold text-primary md:text-4xl">
                                HealthPro for the Ministry of Health
                            </h2>
                            <p className="leading-loose">
                                HealthPro allows the Ministry of Health to
                                efficiently create departments, manage roles and
                                permissions, and administer data on health
                                institutions. The system streamlines the
                                management of training programs, licensing
                                bodies, and job postings, providing a
                                comprehensive view of the healthcare landscape.
                            </p>
                        </div>
                        <div className="flex justify-center md:justify-end">
                            <Image
                                src={'/images/landing/care.png'}
                                alt="about healthpro"
                                className="object-contain"
                                height={500}
                                width={500}
                            />
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl py-20">
                    <div className="grid grid-cols-1 rounded-3xl bg-[#DFF7F7] p-12 dark:bg-primary-950 md:grid-cols-2 lg:p-0 lg:pt-16">
                        <Image
                            src="/images/landing/hand-check.png"
                            alt=""
                            className="hidden justify-self-center object-contain object-bottom lg:inline-block"
                            height={441}
                            width={334}
                        />
                        <div className="self-center">
                            <div className="space-y-5 md:max-w-lg">
                                <h2 className="text-3xl font-semibold leading-normal text-primary">
                                    HealthPro for <br /> Regulatory Bodies
                                </h2>
                                <p className="leading-loose">
                                    HealthPro allows the Ministry of Health to
                                    efficiently create departments, manage roles
                                    and permissions, and administer data on
                                    health institutions. The system streamlines
                                    the management of training programs,
                                    licensing bodies, and job postings,
                                    providing a comprehensive view of the
                                    healthcare landscape.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl rounded-xl py-20">
                    <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
                        <div className="max-w-lg space-y-5 self-center">
                            <h2 className="text-3xl font-semibold leading-normal text-primary">
                                HealthPro for <br /> Health Facilities
                            </h2>
                            <p className="leading-loose">
                                HealthPro provides health facilities with tools
                                to employ and manage healthcare professionals.
                                It allows facilities to define roles and
                                permissions, and offers seamless integration
                                with the Ministry of Health for streamlined
                                operations and regulatory compliance.
                            </p>
                        </div>
                        <div>
                            <Image
                                src="/home/facility-owner.jpg"
                                alt={'nurse writing on a document'}
                                className="w-full rounded-3xl object-cover"
                                height={360}
                                width={530}
                            />
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl py-20">
                    <div className="grid grid-cols-1 gap-12 rounded-3xl bg-[#E8EAFE] px-10 py-10 dark:bg-gray-800 md:grid-cols-2 lg:px-20">
                        <div className="space-y-5 self-center">
                            <h2 className="text-3xl font-semibold text-primary">
                                Get Onboarded to HealthPro
                            </h2>
                            <p className="leading-loose">
                                Unlock the power of streamlined healthcare
                                management with HealthPro. Sign up now to
                                revolutionize how you manage health
                                professionals and facilities.
                            </p>
                        </div>
                        <div className="hidden justify-self-end md:inline-block">
                            <Image
                                src="/home/onboarded.jpg"
                                alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                                className="rounded-3xl object-cover"
                                width={437}
                                height={292}
                            />
                        </div>
                    </div>
                </section>
            </main>
            <footer className="rounded-t-[50px] bg-[#E3F8FF] py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-5 py-10">
                    <div>
                        <h5 className="font-bold">Reach Us</h5>
                        <div className="mt-4 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
                            <div>
                                <h6 className="flex items-center gap-2">
                                    <Mail className="size-5 text-primary" />
                                    Email Addresses
                                </h6>
                                <ul className="mt-3">
                                    <li>ps.medical@health.go.ke</li>
                                    <li>ps.publichealth@health.go.ke</li>
                                    <li>mohcommunication@health.go.ke</li>
                                    <li>complaint@health.go.ke</li>
                                </ul>
                            </div>
                            <div>
                                <h6 className="flex items-center gap-2">
                                    <MapPin className="size-5 text-primary" />
                                    Physical Address
                                </h6>
                                <ul className="mt-3">
                                    <li>MINISTRY OF HEALTHA</li>
                                    <li>fya House, Cathedral Road</li>
                                    <li>
                                        P.O Box 30016 - 00100 Nairobi, Kenya
                                    </li>
                                </ul>
                            </div>
                            <div className="block self-end sm:hidden lg:block">
                                <div className="flex items-center gap-4">
                                    <MinistryOfHealthLogo className="h-7 md:h-9 xl:h-11" />
                                    <div className="h-7 w-px bg-gray-300 md:h-9 xl:h-11"></div>
                                    <HealthProLogo className="h-4 lg:h-5 xl:h-6" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
