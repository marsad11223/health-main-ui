import { MoreVertical } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { ReactNode } from 'react';
import Link from 'next/link';

type Props = {
    title: string;
    value: string;
    subtitle?: string | ReactNode;
    viewHref?: string;
};

export default function DashboardStatsCard({
    title,
    value,
    subtitle,
    viewHref,
}: Props) {
    return (
        <div className="flex cursor-pointer flex-col justify-between rounded-xl bg-white p-6 shadow-sm duration-200 hover:bg-primary hover:text-primary-foreground">
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold md:text-base">{title}</h2>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant={'ghost'} size={'sm'}>
                            <MoreVertical className="size-5" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem asChild>
                            <Link href={viewHref ?? ''}>View</Link>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
            <div>
                <p className="mt-2 text-2xl font-semibold sm:text-4xl">
                    {value}
                </p>
                {subtitle && typeof subtitle === 'string' && (
                    <p className="mt-2 text-sm font-medium">{subtitle}</p>
                )}
                {subtitle && typeof subtitle !== 'string' && subtitle}
            </div>
        </div>
    );
}
