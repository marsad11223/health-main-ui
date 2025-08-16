'use client';
import { Button } from '@/components/ui/button';
import { MoreHorizontalIcon, SmileIcon } from 'lucide-react';

export function MessageBox() {
    function auto_grow(e: HTMLTextAreaElement) {
        e.style.height = '5px';
        e.style.height = e.scrollHeight + 'px';
    }
    return (
        <div className="py-5">
            <div className="rounded-md border p-4">
                <textarea
                    placeholder="Type your message..."
                    className="max-h-24 w-full resize-none focus:outline-none"
                    rows={1}
                    onInput={(e) => auto_grow(e.target as HTMLTextAreaElement)}
                />
                <div className="flex items-center justify-end gap-2">
                    <Button size={'icon'} variant={'ghost'}>
                        <SmileIcon />
                    </Button>
                    <Button size={'icon'} variant={'ghost'}>
                        <MoreHorizontalIcon />
                    </Button>
                    <Button size={'sm'}>Send</Button>
                </div>
            </div>
        </div>
    );
}
