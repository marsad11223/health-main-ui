import { cn } from '@/lib/utils';
import {
    LucideProps,
    MoreVertical,
    TrendingDown,
    TrendingUp,
} from 'lucide-react';
import { ForwardRefExoticComponent, RefAttributes } from 'react';
import { AreaChart, Area, Tooltip, ResponsiveContainer } from 'recharts';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

type Props = {
    title: string;
    icon: ForwardRefExoticComponent<
        Omit<LucideProps, 'ref'> & RefAttributes<SVGSVGElement>
    >;
    value: number;
    viewHref?: string;
    /**
     * Positive or Negative whole number*/
    percentage: number;
    chartData: Array<{ name: string; uv: number }>;
    className?: string;
};

export default function StatCard({
    title,
    icon: Icon,
    value,
    percentage,
    chartData,
    viewHref,
    className,
}: Props) {
    const formatValue = (value: number) => {
        return new Intl.NumberFormat('en-IN', {
            maximumSignificantDigits: 3,
        }).format(value);
    };

    return (
        <div className={cn('rounded-xl bg-white p-6 shadow', className)}>
            <div // TODO
                className="flex justify-between"
            >
                <div className="flex cursor-pointer items-center gap-4">
                    <div className="flex size-12 items-center justify-center rounded-lg border">
                        {Icon && <Icon className="size-5" />}
                    </div>
                    <h3 className="font-semibold">{title}</h3>
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant={'ghost'} size={'sm'}>
                            <MoreVertical className="size-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="flex w-full justify-center p-2">
                        <DropdownMenuItem
                            asChild
                            className="flex w-full cursor-pointer justify-center py-2"
                        >
                            <Link href={viewHref ?? ''}>View</Link>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
            <div className="mt-6 flex items-end justify-between">
                <div className="flex items-start gap-2">
                    <p className="text-4xl font-semibold">
                        {formatValue(value)}
                    </p>
                    <div
                        className={cn(
                            'flex items-center gap-1',
                            percentage > 0 ? 'text-green-500' : 'text-red-500',
                        )}
                    >
                        {percentage > 0 ? (
                            <TrendingUp className="size-5" strokeWidth={2.5} />
                        ) : (
                            <TrendingDown
                                className="size-5"
                                strokeWidth={2.5}
                            />
                        )}
                        <span className="text-sm font-medium">
                            {Math.abs(percentage)}%
                        </span>
                    </div>
                </div>
                <div className="h-16 max-w-36 grow">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            width={500}
                            height={400}
                            data={chartData}
                            margin={{
                                top: 0,
                                right: 0,
                                left: 0,
                                bottom: 0,
                            }}
                        >
                            <Tooltip />
                            <Area
                                type="monotone"
                                dataKey="uv"
                                stroke={percentage > 0 ? '#17B26A' : '#F04438'}
                                fill={percentage > 0 ? '#17B26A' : '#F04438'}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
