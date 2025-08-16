'use client';
import Header from '@/components/ui/header';
interface MainLayoutProps {
    children: React.ReactNode;
}

export default function AuthLayout({ children }: MainLayoutProps) {
    return (
        <div className="flex h-screen flex-col bg-gray-100">
            <Header hideNavigation={true} borderBottom />
            {children}
        </div>
    );
}
