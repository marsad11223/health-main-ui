import { Button } from '@/components/ui/button';
import { SquareArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

type Props = {
    className?: string;
    imgSrc: string;
    title: string;
    date: string;
    description: string;
    venue: string;
    credits: number;
    eventLink: string;
};

export function EventCard(data: Props) {
    return (
        <div className="flex h-full flex-col items-start justify-between rounded-xl border bg-white p-5">
            <div>
                <div className="aspect-[7/3] w-full overflow-hidden">
                    <Image
                        src={data.imgSrc}
                        alt="hello"
                        className="size-full overflow-hidden rounded-lg object-cover"
                        height={170}
                        width={340}
                    />
                </div>
                <h3 className="mt-2 text-lg font-semibold text-primary">
                    {data.title}
                </h3>
                <p className="text-xs font-medium text-gray-500">{data.date}</p>
                <p className="mt-2 line-clamp-2 text-xs font-medium text-gray-500">
                    {data.description}
                </p>
                <div className="mt-2 flex justify-between gap-2 text-xs font-medium text-gray-500">
                    <p>
                        <span className="font-bold text-primary">Venue: </span>{' '}
                        {data.venue}
                    </p>
                    <p>
                        <span className="font-bold text-primary">
                            Credits:{' '}
                        </span>
                        {data.credits}
                    </p>
                </div>
            </div>
            <Button size="sm" className="mt-2" asChild>
                <Link href={data.eventLink}>
                    Proceed to Event
                    <SquareArrowUpRight />{' '}
                </Link>
            </Button>
        </div>
    );
}
