import { User } from '@/assets/svgs';

// import { CHP } from './chp-schemas';
import { Avatar } from '@/components/ui/avatar';
import { AvatarFallback, AvatarImage } from '@radix-ui/react-avatar';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useRouter } from 'next/navigation';

// TODO use CHP type
export default function FacilitySideBar({ data }: { data: any }) {
    const router = useRouter();

    return (
        <section className="space-y-4">
            <div className="flex flex-row items-center justify-start gap-2">
                <ArrowLeft onClick={() => router.back()} />
                <div className="flex flex-row space-x-3">
                    <Avatar>
                        <AvatarImage src={data?.imageUrl} alt="Pic" />
                        <AvatarFallback>
                            <User />
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-1">
                        <span className="text-left text-base font-semibold leading-5 text-[#344054]">
                            {data?.name}
                        </span>
                        <span className="text-left text-sm font-normal leading-5 text-[#475467]">
                            {data?.facilityType}
                        </span>
                    </div>
                </div>
            </div>
            <Separator />
            {/* TODO: Add Status in DB */}
            <div className="py-7flex flex-col items-center justify-start space-y-2 text-left">
                <span className="ml-0 pl-0 text-left text-base font-semibold leading-5 text-[#344054]">
                    Status
                </span>

                <Badge
                    variant={'outline'}
                    className="flex w-max flex-row items-center space-x-2 border-[#17B26A]"
                >
                    <div className="h-2 w-2 rounded-full bg-[#17B26A]" />
                    <span className="text-xs text-[#067647]">
                        {data?.category}
                    </span>
                </Badge>
            </div>
            <Separator />
            <h3 className="text-center font-bold">Actions</h3>
            <div className="w-full space-y-4 rounded-xl bg-[#F9FAFB] p-6 shadow-custom-sm lg:mt-28">
                <span className="text-base font-semibold leading-5 text-[#344054]">
                    Audit Trail log
                </span>
                <p className="text-xs font-normal leading-5 text-[##75467BF] opacity-50">
                    <span className="font-semibold">Created By:</span>
                    <br />
                    Mark Johson on 24th Sep 2020{' '}
                </p>
            </div>
        </section>
    );
}
