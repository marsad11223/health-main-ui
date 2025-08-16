import { Info, X } from 'lucide-react';

type Props = {
    message: string;
    time: string;
};

export default function DashboardNotificationCard({ message, time }: Props) {
    return (
        <div className="flex rounded-2xl border bg-white p-2.5 shadow-sm">
            <div className="flex size-[37px] items-center justify-center rounded-full outline outline-gray-200">
                <Info className="rounded-full outline outline-offset-2 outline-gray-400" />
            </div>
            <div className="flex flex-1 items-center p-1.5">
                <div className="flex-1">
                    <p className="text-sm font-semibold">
                        {/* <span className="text-primary">256</span> License
                        Approvals */}
                        {message}
                    </p>
                    <p className="text-sm">{time}</p>
                    <button className="mt-3 text-sm font-semibold text-primary">
                        View
                    </button>
                </div>
                <div>
                    <button>
                        <X className="size-5 text-gray-600" />
                    </button>
                </div>
            </div>
        </div>
    );
}
