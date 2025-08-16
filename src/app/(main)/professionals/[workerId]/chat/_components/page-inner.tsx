'use client';
import { SearchInput } from '@/components/common/search-input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MoreVertical, SquarePen, XIcon } from 'lucide-react';
import { ChatCard } from './chat-card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSent } from './message-sent';
import { MessageRecieved } from './message-recieved';
import { MessageBox } from './message-box';
import { useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import {
    useGetConversationsQuery,
    useGetMessagesQuery,
} from '@/store/api-slices/professionals/chat/chat-api';

export function ChatPageInner() {
    const [profileOpen, setProfileOpen] = useState(false);
    const { data: convos } = useGetConversationsQuery({});
    const { data: messages } = useGetMessagesQuery({});

    const [searchInput, setSearchInput] = useState('');

    const conversations = useMemo(() => {
        if (!convos || !convos.data) return [];
        if (!searchInput) return convos.data;
        return convos.data.filter((convo) =>
            convo.name.toLowerCase().includes(searchInput.toLowerCase()),
        );
    }, [convos, searchInput]);

    return (
        <div className="container mt-4 md:pt-8">
            <h1 className="text-2xl font-bold">All Messages</h1>
            <Card className="mt-4 h-[calc(100vh-15rem)] overflow-hidden bg-white">
                <div className="grid h-full grid-cols-[360px,1fr,360px]">
                    {/* Left */}
                    <div className="flex flex-col overflow-hidden border-r">
                        <div className="flex items-center justify-between p-6">
                            <div className="flex items-center gap-2">
                                <h3 className="text-lg font-semibold">
                                    Messages
                                </h3>
                                <div className="rounded-md border p-1 text-xs leading-none">
                                    30
                                </div>
                            </div>

                            <Button size={'icon'} variant={'outline'}>
                                <SquarePen />
                            </Button>
                        </div>
                        <div className="px-5 pb-3">
                            <SearchInput onChangeValue={setSearchInput} />
                        </div>
                        {/* Convo List */}
                        <ScrollArea>
                            <ul>
                                {conversations?.map((convo) => (
                                    <ChatCard key={convo.id} data={convo} />
                                ))}
                            </ul>
                        </ScrollArea>
                    </div>

                    {/* Mid */}
                    <div
                        className={cn(
                            'flex flex-col overflow-hidden',
                            !profileOpen && 'col-span-2',
                        )}
                    >
                        {/* Header */}
                        <div className="flex justify-between border-b px-6 py-5">
                            <div className="flex items-center gap-3">
                                <Avatar>
                                    <AvatarImage src="https://github.com/shadcn.png" />
                                    <AvatarFallback>CN</AvatarFallback>
                                </Avatar>
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900 group-hover:text-white">
                                        James Kamau
                                    </h3>
                                    <p className="text-sm text-gray-600 group-hover:text-white">
                                        @kama
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button
                                    size={'sm'}
                                    onClick={() => setProfileOpen(!profileOpen)}
                                >
                                    View Profile
                                </Button>
                                <Button variant={'ghost'} size={'icon'}>
                                    <MoreVertical />
                                </Button>
                            </div>
                        </div>

                        {/* Body */}
                        <div className="flex grow flex-col overflow-hidden px-6">
                            <div className="grow overflow-y-hidden">
                                <ScrollArea className="h-full">
                                    <ul>
                                        {messages?.data?.map((message) => {
                                            if (message.senderId !== '1') {
                                                return (
                                                    <MessageRecieved
                                                        key={message.id}
                                                        message={
                                                            message.message
                                                        }
                                                        time={message.time}
                                                        sender={
                                                            message.senderName
                                                        }
                                                        senderImage={
                                                            message.senderImage
                                                        }
                                                    />
                                                );
                                            } else {
                                                return (
                                                    <MessageSent
                                                        key={message.id}
                                                        message={
                                                            message.message
                                                        }
                                                        time={message.time}
                                                        sender="You"
                                                    />
                                                );
                                            }
                                        })}
                                    </ul>
                                </ScrollArea>
                            </div>

                            <MessageBox />
                        </div>
                    </div>

                    {/* Right */}
                    <div className={cn('border-l', !profileOpen && 'hidden')}>
                        <div className="relative flex h-32 items-end justify-center bg-gradient-to-tr from-[#36A5A699] to-[#4264D0]">
                            <Button
                                variant={'ghost'}
                                size={'icon'}
                                className="absolute right-2 top-2 text-white hover:text-black"
                                onClick={() => setProfileOpen(!profileOpen)}
                            >
                                <XIcon />
                            </Button>
                            <div className="-mb-12 size-24 rounded-full bg-red-100 shadow-md outline-2 outline-white"></div>
                        </div>

                        <div className="mt-16 px-6">
                            <h3 className="text-xl font-semibold">
                                James Kamau
                            </h3>
                            <p className="text-sm text-gray-600">
                                mary@swifthealth.com
                            </p>
                            <Button
                                size={'sm'}
                                className="mt-4"
                                onClick={() => setProfileOpen(!profileOpen)}
                            >
                                Close Profile
                            </Button>
                        </div>

                        <div className="space-y-6 p-6 text-gray-600">
                            <div className="text-sm">
                                <h4 className="font-medium">About Me</h4>
                                <p>
                                    I’m an experienced OR nurse dedicated to
                                    providing excellent surgical care. With a
                                    focus on patient safety and teamwork.
                                </p>
                            </div>
                            <div className="text-sm">
                                <h4 className="font-medium">About Me</h4>
                                <ul className="mt-4 space-y-4">
                                    <li className="flex gap-2">
                                        <div className="size-12 bg-red-100"></div>
                                        <div className="text-sm text-gray-600">
                                            <p className="font-medium">
                                                Position
                                            </p>
                                            <p>Company A</p>
                                            <p className="mt-2">
                                                Jan 2020 - Present
                                            </p>
                                        </div>
                                    </li>
                                    <li className="flex gap-2">
                                        <div className="size-12 bg-red-100"></div>
                                        <div className="text-sm text-gray-600">
                                            <p className="font-medium">
                                                Position
                                            </p>
                                            <p>Company A</p>
                                            <p className="mt-2">
                                                Jan 2020 - Present
                                            </p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
}
