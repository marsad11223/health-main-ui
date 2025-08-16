'use client';
import { HealthProLogo } from '@/assets/svgs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    Bell,
    ChevronDown,
    Menu,
    MessageCircleMore,
    Settings,
} from 'lucide-react';
import Link from 'next/link';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { usePathname } from 'next/navigation';
import {
    Drawer,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
} from '@/components/ui/drawer';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { useState } from 'react';

type NavLink = {
    title: string;
    href: string;
    /**
     * helper href string to check if the link is active
     * @example '/dashboard/home'
     * */
    activeMatch: string;
    subMenu?: {
        title: string;
        href: string;
    }[];
};

type ProfileLinks = {
    title: string;
    href: string;
    icon?: null | React.ReactNode;
    onClick?: () => void;
};

type Props = {
    navLinks: NavLink[];
    profileLinks?: ProfileLinks[];
    settingsLink?: string;
    notificationLink?: string;
    chatLink?: string;
};

export default function DashboardHeader({
    navLinks,
    profileLinks,
    settingsLink,
    notificationLink,
    chatLink,
}: Props) {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const pathname = usePathname();
    const checkActive = (href: string) => {
        if (href === '/') {
            return pathname === href;
        }

        return pathname.includes(href);
    };

    return (
        <header className="fixed left-0 right-0 top-0 z-50 flex h-16 items-center bg-white shadow md:h-20">
            <div className="mx-auto flex w-full max-w-screen-2xl items-center justify-between px-4 md:px-8">
                <div className="flex items-center gap-4">
                    <HealthProLogo className="h-4 lg:h-5 xl:h-6" />
                </div>

                <div className="flex items-center gap-2 sm:gap-4 custom-lg:hidden">
                    {chatLink && (
                        <Button size="icon" variant={'ghost'} asChild>
                            <Link href={chatLink}>
                                <MessageCircleMore />
                            </Link>
                        </Button>
                    )}

                    <button className="relative">
                        <Link href={notificationLink || ''}>
                            <span className="absolute bottom-3 left-2.5 flex size-3 items-center justify-center rounded-2xl bg-secondary text-[8px] text-white">
                                3
                            </span>
                            <Bell className="size-5" />
                        </Link>
                    </button>
                    <Button
                        onClick={() => setIsDrawerOpen(true)}
                        size="icon"
                        variant="outline"
                    >
                        <Menu />
                    </Button>
                </div>

                <nav className="hidden items-center gap-2 custom-lg:flex custom-lg:gap-10">
                    <ul className="flex items-center gap-1 custom-lg:gap-3">
                        {navLinks.map((navLink, index) => (
                            <li key={navLink.title + index}>
                                {navLink.subMenu ? (
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                variant={
                                                    !checkActive(
                                                        navLink.activeMatch,
                                                    )
                                                        ? 'ghost'
                                                        : undefined
                                                }
                                                size={'sm'}
                                            >
                                                <span>{navLink.title}</span>
                                                <ChevronDown strokeWidth={2} />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            {navLink.subMenu.map(
                                                (subLink, index) => (
                                                    <DropdownMenuItem
                                                        key={index}
                                                        asChild
                                                    >
                                                        <Link
                                                            href={subLink.href}
                                                        >
                                                            {subLink.title}
                                                        </Link>
                                                    </DropdownMenuItem>
                                                ),
                                            )}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                ) : (
                                    <Button
                                        asChild
                                        size={'sm'}
                                        variant={
                                            !checkActive(navLink.activeMatch)
                                                ? 'ghost'
                                                : undefined
                                        }
                                    >
                                        <Link href={navLink.href}>
                                            {navLink.title}
                                        </Link>
                                    </Button>
                                )}
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-1">
                        {settingsLink && (
                            <Button
                                variant={'ghost'}
                                size={'icon'}
                                className="relative"
                                asChild
                            >
                                <Link href={settingsLink}>
                                    <Settings />
                                </Link>
                            </Button>
                        )}

                        {chatLink && (
                            <Button size="icon" variant="ghost" asChild>
                                <Link href={chatLink}>
                                    <MessageCircleMore />
                                </Link>
                            </Button>
                        )}
                        <Button
                            variant={'ghost'}
                            size={'icon'}
                            className="relative"
                            asChild
                        >
                            <Link href={notificationLink || ''}>
                                <span className="absolute right-1.5 top-1 flex size-3 items-center justify-center rounded-2xl bg-secondary text-[8px] text-white">
                                    2
                                </span>
                                <Bell />
                            </Link>
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button className="flex items-center">
                                    <Avatar>
                                        <AvatarImage src="https://github.com/shadcn.png" />
                                        <AvatarFallback>CN</AvatarFallback>
                                    </Avatar>
                                    <ChevronDown
                                        className="size-5"
                                        strokeWidth={2.5}
                                    />
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                {profileLinks?.map(
                                    ({ title, href, icon, onClick }) => (
                                        <DropdownMenuItem
                                            key={title}
                                            className="cursor-pointer"
                                            onClick={onClick}
                                        >
                                            {icon}
                                            <Link href={href}>{title}</Link>
                                        </DropdownMenuItem>
                                    ),
                                )}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </nav>
            </div>

            {/* Mobile Drawer */}
            <Drawer
                open={isDrawerOpen}
                onOpenChange={() => setIsDrawerOpen(false)}
                direction="left"
            >
                <DrawerContent className="min-w-60">
                    <DrawerTitle className="hidden">HealthPro Menu</DrawerTitle>
                    <DrawerHeader>
                        <div className="mb-8 flex items-center gap-4">
                            <HealthProLogo className="h-3" />
                        </div>
                        <ul className="grid gap-1">
                            {navLinks.map((navLink, index) => (
                                <li key={index}>
                                    {navLink.subMenu ? (
                                        <Collapsible>
                                            <CollapsibleTrigger asChild>
                                                <Button
                                                    size={'sm'}
                                                    variant={
                                                        !checkActive(
                                                            navLink.activeMatch,
                                                        )
                                                            ? 'outline'
                                                            : undefined
                                                    }
                                                    className="w-full justify-start"
                                                >
                                                    {navLink.title}
                                                </Button>
                                            </CollapsibleTrigger>
                                            <CollapsibleContent>
                                                <ul>
                                                    {navLink.subMenu.map(
                                                        (subLink, index) => (
                                                            <li key={index}>
                                                                <Button
                                                                    size="sm"
                                                                    className="w-full justify-start"
                                                                    asChild
                                                                    variant={
                                                                        'ghost'
                                                                    }
                                                                    onClick={() =>
                                                                        setIsDrawerOpen(
                                                                            false,
                                                                        )
                                                                    }
                                                                >
                                                                    <Link
                                                                        href={
                                                                            subLink.href
                                                                        }
                                                                    >
                                                                        {
                                                                            subLink.title
                                                                        }
                                                                    </Link>
                                                                </Button>
                                                            </li>
                                                        ),
                                                    )}
                                                </ul>
                                            </CollapsibleContent>
                                        </Collapsible>
                                    ) : (
                                        <Button
                                            key={index}
                                            size="sm"
                                            variant={
                                                !checkActive(
                                                    navLink.activeMatch,
                                                )
                                                    ? 'outline'
                                                    : undefined
                                            }
                                            className="w-full justify-start"
                                            asChild
                                            onClick={() =>
                                                setIsDrawerOpen(false)
                                            }
                                        >
                                            <Link href={navLink.href}>
                                                {navLink.title}
                                            </Link>
                                        </Button>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </DrawerHeader>
                    <DrawerFooter>
                        <div className="flex items-center gap-4">
                            <Avatar>
                                <AvatarImage src="https://github.com/shadcn.png" />
                                <AvatarFallback>CN</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">Shadrach</p>
                                <p className="text-xs text-gray-500">Admin</p>
                            </div>
                        </div>
                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        </header>
    );
}
