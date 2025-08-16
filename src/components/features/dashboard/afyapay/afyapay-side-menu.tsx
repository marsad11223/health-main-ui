import Image from 'next/image';
import { MoreVertical } from 'lucide-react';
import { useGetAfyaPayTransactionsQuery } from '@/store/api-slices/facility/afyapay-api';
import Loader from '@/components/ui/loader';
import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation';
import { getTransactionsRoute } from '@/lib/utils';
export default function AfyapaySideMenu() {
    const router = useRouter();
    const pathname = usePathname();

    const { data, isLoading, isFetching } = useGetAfyaPayTransactionsQuery({
        page: 1,
        limit: 10,
    });

    const transactions = Array.isArray(data?.data?.transactions)
        ? data.data.transactions
        : [];
    return (
        <>
            <div className="flex flex-row space-x-3 pb-5">
                <Image
                    src="/management/cards.svg"
                    alt={'login image'}
                    className="rounded-lg object-cover object-center"
                    width={348}
                    height={232}
                    priority
                />
            </div>
            <div className="space-y-5 py-7">
                <div className="flex flex-row justify-between">
                    <div className="flex w-full flex-row items-center justify-between border-b border-opacity-10 pb-7">
                        <span className="ml-0 pl-0 text-left text-[18px] font-semibold leading-[20px] text-[#101828]">
                            Recent transactions
                        </span>
                    </div>
                    <MoreVertical className="size-5 cursor-pointer opacity-40" />
                </div>
                <Loader visible={isLoading || isFetching} />
                {data && data.success && transactions && (
                    <>
                        {transactions?.map(
                            (transaction: any, index: number) => (
                                <div
                                    key={index}
                                    className="flex flex-row items-center justify-between border-b border-opacity-10 pb-5 md:w-[95%]"
                                >
                                    <p className="text-[14px] font-normal leading-[20px] text-[#475467]">
                                        <span className="font-normal text-[#101828] opacity-70">
                                            {transaction.type}
                                        </span>
                                        <br />
                                        <span className="opacity-60">
                                            -KES {transaction.amount}
                                        </span>
                                    </p>
                                    <p className="text-[14px] font-normal leading-[20px] text-[#475467] opacity-60">
                                        {transaction.date}
                                    </p>
                                </div>
                            ),
                        )}
                    </>
                )}

                <p
                    className="cursor-pointer text-right text-[14px] font-semibold leading-[20px] text-[#0270BD] hover:text-fuchsia-950 md:mr-4"
                    onClick={() => router.push(getTransactionsRoute(pathname))}
                >
                    View all transactions
                </p>
            </div>
        </>
    );
}
