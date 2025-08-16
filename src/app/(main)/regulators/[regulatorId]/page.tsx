'use client';
import Head from 'next/head';
import React from 'react';
import Image from 'next/image';
import CustomLink from '@/components/ui/custom-link';

const RegulatorsPage = () => {
    return (
        <div className="min-h-screen items-center justify-center bg-white text-gray-700 dark:bg-gray-900 dark:text-gray-200">
            <div className="text-center">
                <div className="flex items-center justify-center">
                    <Image
                        src="/logo.png" // Replace with your logo path
                        alt="Logo"
                        width={350}
                        height={150}
                        className="w-auto"
                    />
                </div>
                <h1 className="mb-10 text-2xl font-bold">
                    Welcome to {process.env.NEXT_PUBLIC_APP_NAME}
                </h1>
            </div>
            <div className="flex w-full items-center justify-center">
                <Head>
                    <title>Privacy Policy</title>
                    <meta
                        name="description"
                        content="Privacy Policy of Our Service"
                    />
                </Head>
                <div className="mb-10 max-w-3xl rounded-lg bg-white p-8 shadow-md dark:bg-primary-800">
                    <h1 className="mb-6 text-2xl font-bold">Privacy Policy</h1>

                    <h2 className="mb-4 text-xl font-semibold">
                        1. Introduction
                    </h2>
                    <p className="mb-4">
                        This Privacy Policy explains how we collect, use, and
                        protect your personal information...
                    </p>

                    <h2 className="mb-4 text-xl font-semibold">
                        2. Information We Collect
                    </h2>
                    <p className="mb-4">
                        We may collect the following types of information:
                    </p>
                    <ul className="mb-4 ml-6 list-disc">
                        <li>
                            Personal identification information (e.g., name,
                            email address)
                        </li>
                        <li>Usage data (e.g., how you use our services)</li>
                    </ul>

                    <h2 className="mb-4 text-xl font-semibold">
                        3. How We Use Your Information
                    </h2>
                    <p className="mb-4">
                        We use the information we collect for various purposes,
                        including:
                    </p>
                    <ul className="mb-4 ml-6 list-disc">
                        <li>To provide and maintain our services</li>
                        <li>To notify you about changes to our services</li>
                    </ul>

                    <h2 className="mb-4 text-xl font-semibold">
                        4. Data Security
                    </h2>
                    <p className="mb-4">
                        We take the security of your personal information
                        seriously and implement appropriate measures...
                    </p>

                    <h2 className="mb-4 text-xl font-semibold">
                        5. Changes to This Privacy Policy
                    </h2>
                    <p className="mb-4">
                        We may update our Privacy Policy from time to time. We
                        will notify you of any changes...
                    </p>

                    <CustomLink isButton={true} href={`/`}>
                        Back Home
                    </CustomLink>
                </div>
            </div>
        </div>
    );
};

export default RegulatorsPage;
