type Props = {
    message: string;
    time: string;
    sender: string;
};

export function MessageSent(data: Props) {
    return (
        <li className="flex justify-end">
            <div>
                <div className="space-y-1.5">
                    <div className="flex items-end justify-between">
                        <span className="text-sm font-medium text-gray-500">
                            {data.sender}
                        </span>
                        <span className="text-xs text-gray-500">
                            {data.time}
                        </span>
                    </div>
                    <div className="full rounded-lg rounded-tr-none bg-primary px-3.5 py-2.5 text-white">
                        {data.message}
                    </div>
                </div>
            </div>
        </li>
    );
}
