import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

type Props = {
    message: string;
    time: string;
    sender: string;
    senderImage?: string;
};

export function MessageRecieved(props: Props) {
    return (
        <li className="flex justify-start">
            <div className="flex gap-3">
                <Avatar>
                    <AvatarImage src={props.senderImage} />
                    <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <div className="space-y-1.5">
                    <div className="flex items-end justify-between gap-4">
                        <span className="text-sm font-medium text-gray-500">
                            {props.sender}
                        </span>
                        <span className="text-xs text-gray-500">
                            {props.time}
                        </span>
                    </div>
                    <div className="full rounded-lg rounded-tl-none bg-gray-100 px-3.5 py-2.5">
                        {props.message}
                    </div>
                </div>
            </div>
        </li>
    );
}
