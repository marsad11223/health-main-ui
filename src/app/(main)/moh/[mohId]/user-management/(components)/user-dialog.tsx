import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Loader } from 'lucide-react';
import { FacilityUser } from '@/types/types';
import { useEffect } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
const formSchema = z.object({
    firstName: z.string().min(2),
    lastName: z.string().min(2),
    userId: z.string().min(3),
    email: z.string().email(),
    phone: z.string().min(10),
    role: z.any().optional(),
    isSignatory: z.boolean().default(false),
    sendEmail: z.boolean().default(false),
});

type FormData = z.infer<typeof formSchema>;

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    currentUser?: FacilityUser;
    setCurrentUser: (role: FacilityUser) => void;
    onSave: () => void;
    isLoading: boolean;
};

export default function FacilityUsersDialog({
    open,
    onOpenChange,
    currentUser,
    setCurrentUser,
    onSave,
    isLoading,
}: Props) {
    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            firstName: '',
            lastName: '',
            userId: '',
            email: '',
            phone: '',
            role: '',
            isSignatory: false,
            sendEmail: false,
        },
    });
    useEffect(() => {
        if (currentUser) {
            form.reset({
                firstName: currentUser.firstName || '',
                lastName: currentUser.lastName || '',
                userId: currentUser.userId || '',
                email: currentUser.email || '',
                phone: currentUser.phone || '',
                role: currentUser.role || '',
            });
        }
    }, [currentUser, form.reset, form]);
    const handleSubmit = (data: FormData) => {
        onSave();
        setCurrentUser(data as any);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-screen-lg">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)}>
                        <DialogHeader>
                            <DialogTitle className="mb-3">
                                View/Edit Users
                            </DialogTitle>
                            <DialogDescription className="hidden">
                                Dialog box to View/Edit User
                            </DialogDescription>
                            <div className="grid grid-cols-2 gap-x-8 gap-y-4 rounded-lg border p-5">
                                <FormField
                                    control={form.control}
                                    name="firstName"
                                    render={({
                                        field,
                                        fieldState: { error },
                                    }) => (
                                        <FormItem>
                                            <FormLabel className="text-default">
                                                First Name
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    {...field}
                                                    error={error}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="lastName"
                                    render={({
                                        field,
                                        fieldState: { error },
                                    }) => (
                                        <FormItem>
                                            <FormLabel className="text-default">
                                                Last Name
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    {...field}
                                                    error={error}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="userId"
                                    render={({
                                        field,
                                        fieldState: { error },
                                    }) => (
                                        <FormItem>
                                            <FormLabel className="text-default">
                                                ID Number
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    {...field}
                                                    error={error}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({
                                        field,
                                        fieldState: { error },
                                    }) => (
                                        <FormItem>
                                            <FormLabel className="text-default">
                                                Email Address
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    {...field}
                                                    error={error}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="phone"
                                    render={({
                                        field,
                                        fieldState: { error },
                                    }) => (
                                        <FormItem>
                                            <FormLabel className="text-default">
                                                Phone Number
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    {...field}
                                                    error={error}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="role"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-default">
                                                Assign Role
                                            </FormLabel>
                                            <FormControl>
                                                <RadioGroup
                                                    onValueChange={(val) =>
                                                        field.onChange(
                                                            val === 'caders',
                                                        )
                                                    }
                                                >
                                                    <div className="flex items-center space-x-2">
                                                        <RadioGroupItem value="caders" />
                                                        <span className="text-xs">
                                                            Add Cadres
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center space-x-2">
                                                        <RadioGroupItem value="regulatoryBody" />
                                                        <span className="text-xs">
                                                            Add Regulatory
                                                            Bodies
                                                        </span>
                                                    </div>
                                                </RadioGroup>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </DialogHeader>
                        <Separator className="my-5" />
                        <DialogFooter>
                            <div className="flex w-full justify-between">
                                <Button
                                    type="button"
                                    variant={'outline'}
                                    onClick={() => onOpenChange(false)}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit">
                                    {isLoading && (
                                        <Loader className="animate-spin" />
                                    )}
                                    Save
                                </Button>
                            </div>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
