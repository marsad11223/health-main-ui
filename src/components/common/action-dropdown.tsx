'use client';

import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Check, X, ChevronsUpDown } from 'lucide-react';
import { useState } from 'react';

export function ActionDropdown({
    onApprove,
    onDecline,
    disabled = false,
}: {
    onApprove: () => void;
    onDecline: () => void;
    disabled?: boolean;
}) {
    const [isOpen, setIsOpen] = useState(false);
    const handleDecline = () => {
        setIsOpen(false);
        onDecline();
    };
    const handleApprove = () => {
        setIsOpen(false);
        onApprove();
    };
    return (
        <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
            <DropdownMenuTrigger asChild>
                <Button
                    disabled={disabled}
                    variant="default"
                    className="flex items-center gap-2"
                >
                    <ChevronsUpDown size={14} />
                    Actions
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="mt-1 w-40">
                <DropdownMenuItem
                    onClick={handleApprove}
                    className="cursor-pointer"
                >
                    <Check className="mr-2 h-4 w-4" />
                    Approve
                </DropdownMenuItem>

                <DropdownMenuItem
                    onClick={handleDecline}
                    className="cursor-pointer"
                >
                    <X className="mr-2 h-4 w-4" />
                    Decline
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
