import { MoreVertical, ArrowDown, ArrowUp } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface DataPoint {
    name: string;
    value: number;
}

interface ChartCardProps {
    data: DataPoint[];
    progress: number;
    negative: boolean;
    amount: string;
}

export default function ChartCard({
    data,
    progress = 10,
    negative = false,
    amount = '',
}: ChartCardProps) {
    return (
        <div className="flex flex-col space-y-5">
            <div className="h-auto w-auto cursor-pointer rounded-xl bg-white p-6 text-primary-foreground shadow-sm duration-200 lg:w-[260px]">
                <div className="flex w-full flex-row justify-between">
                    <div className="flex w-full flex-row items-center justify-between">
                        <span className="ml-0 pl-0 text-left text-[9.7px] font-semibold leading-[20px] text-[#101828]">
                            Average Expenditure
                        </span>
                    </div>
                    <MoreVertical className="size-3 cursor-pointer text-black opacity-50" />
                </div>
                <div className="flex flex-row">
                    <div className="w-2/3">
                        <p className="text-[20.89px] font-semibold text-[#101828]">
                            KES {amount}
                        </p>
                        <p className="inline-flex flex-row items-center text-[8.49px] font-semibold text-[#101828]">
                            <span
                                className={`text mr-1 inline-flex flex-row items-center ${negative ? 'text-red-500' : 'text-green-500'}`}
                            >
                                {negative ? (
                                    <ArrowDown className="size-2.5" />
                                ) : (
                                    <ArrowUp className="size-2.5" />
                                )}
                                {progress}%
                            </span>
                            vs last month
                        </p>
                    </div>
                    <div className="mt-4 h-auto w-1/3">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data}>
                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke={negative ? '#F04438' : '#17B26A'}
                                    strokeWidth={2}
                                    dot={false}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
