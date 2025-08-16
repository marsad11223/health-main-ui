import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { InfoIcon, X } from 'lucide-react';

interface EmployeeCardProps {
    name: string;
    role?: string;
    imageUrl?: string;
    onRemove: () => void;
    conflictMessage?: string;
    status?: string;
}

export function EmployeeShiftCard({
    name,
    role,
    imageUrl,
    onRemove,
    conflictMessage = 'Schedule conflict',
    status,
}: EmployeeCardProps) {
    return (
        <div className="relative mt-2 flex items-center justify-between rounded-lg border bg-white p-3 shadow-sm">
            <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-[-9px] top-[-5px] !bg-transparent text-muted-foreground hover:text-red-500"
                onClick={onRemove}
            >
                <X className="h-4 w-4" />
            </Button>
            <div className="flex items-center">
                {imageUrl && (
                    <Avatar className="h-12 w-12">
                        <AvatarImage src={imageUrl} alt={name} />
                        <AvatarFallback>{name.charAt(0)}</AvatarFallback>
                    </Avatar>
                )}

                <div className="ml-4">
                    <div className="text-sm font-semibold">{name}</div>
                    {role && (
                        <p className="text-xs text-muted-foreground">{role}</p>
                    )}
                </div>
            </div>

            <div className="flex flex-col items-center justify-between space-y-2 text-xs">
                {conflictMessage && (
                    <span className="rounded-full bg-red-300 px-2 py-1 text-red-500">
                        <span className="flex items-center">
                            <InfoIcon className="mr-1 h-4 w-4" />
                            {conflictMessage}
                        </span>
                    </span>
                )}

                {status && (
                    <span className="rounded-full bg-green-300 px-2 py-1 text-green-500">
                        {status}
                    </span>
                )}
            </div>
        </div>
    );
}
