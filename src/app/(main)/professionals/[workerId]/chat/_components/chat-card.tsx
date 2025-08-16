import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Conversation } from '@/types/types';

type Props = {
    data: Conversation;
};

export function ChatCard({ data }: Props) {
    return (
        <li className="group border-t p-4 duration-150 hover:cursor-pointer hover:bg-primary">
            <div className="flex justify-between">
                <div className="flex items-center gap-4">
                    <div className="size-2 rounded-xl bg-primary" />
                    <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarImage src={data.image} />
                            <AvatarFallback>
                                {data.name
                                    .split(' ')
                                    .map((name) => name[0])
                                    .join('')
                                    .toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <h3 className="text-sm font-semibold text-gray-700 group-hover:text-white">
                                {data.name}
                            </h3>
                            <p className="text-sm text-gray-600 group-hover:text-white">
                                @{data.username}
                            </p>
                        </div>
                    </div>
                </div>
                <span className="text-sm text-gray-600 group-hover:text-white">
                    {data.time}
                </span>
            </div>
            <div className="mt-2 px-6">
                <p className="text-sm text-gray-600 group-hover:text-white">
                    {data.lastMessage}
                </p>
            </div>
        </li>
    );
}
