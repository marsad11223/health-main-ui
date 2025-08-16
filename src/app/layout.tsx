'use client';
//import type { Metadata } from 'next';
import { Providers } from './providers';
import NextTopLoader from 'nextjs-toploader';
import { SessionProvider } from 'next-auth/react';
import './globals.css';

import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';

// Configure the Inter font
const inter = Inter({
    subsets: ['latin'], // Specify subsets based on your needs
    variable: '--font-inter', // Optional: for using custom CSS variables
    display: 'swap', // Controls font loading behavior
});

//export const metadata: Metadata = {
//    title: `${process.env.NEXT_PUBLIC_APP_NAME}`,
//    description: `${process.env.NEXT_PUBLIC_APP_NAME}`,
//};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
    modal: React.ReactNode;
}>) {
    return (
        <html lang="en" className="h-full w-full">
            <body
                className={`${inter.className} h-full w-full text-gray-600 dark:text-gray-100`}
            >
                <Providers>
                    <NextTopLoader />
                    <SessionProvider>{children}</SessionProvider>
                    <Toaster richColors position="top-center" />
                </Providers>
            </body>
        </html>
    );
}
