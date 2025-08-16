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
import { useGetFacilityRolesQuery } from '@/store/api-slices/facility/role/roles-api';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectValue,
} from '@/components/ui/select';
import { SelectTrigger } from '@radix-ui/react-select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { AlertTriangle, ChevronDown, Loader } from 'lucide-react';
import { FacilityUser } from '@/types/types';
import Image from 'next/image';
import { useEffect } from 'react';
import { Label } from '@/components/ui/label';
const formSchema = z.object({
    firstName: z.string().min(2),
    lastName: z.string().min(2),
    userId: z.string().min(3),
    email: z.string().email(),
    phone: z.string().min(10),
    role: z.string().min(1, 'Role is required'),
    isSignatory: z.boolean().default(false),
    sendEmail: z.boolean().default(false),
});

type FormData = z.infer<typeof formSchema>;

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    currentUser?: FacilityUser; // If editing an existing user
    onSave: (user: FacilityUser) => void;
    isLoading: boolean;
};

export default function FacilityUsersDialog({
    open,
    onOpenChange,
    currentUser,
    onSave,
    isLoading,
}: Props) {
    // TODO: Need to improve this query
    const { data: userRoles } = useGetFacilityRolesQuery({
        facilityId: '1',
        page: 1,
        limit: 100,
    });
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
                role: currentUser.role.id || '',
                isSignatory: false,
                sendEmail: false,
            });
        }
    }, [currentUser, form.reset]);

    const handleSubmit = (data: FormData) => {
        onSave(data as any);
    };

    const isSignatory = form.watch('isSignatory');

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
                            <div className="grid grid-cols-1 gap-x-8 gap-y-2 rounded-lg border p-3 sm:grid-cols-2 sm:gap-y-4 sm:p-5">
                                <FormField
                                    control={form.control}
                                    name="firstName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-default">
                                                First Name
                                            </FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="lastName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-default">
                                                Last Name
                                            </FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="userId"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-default">
                                                ID Number
                                            </FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-default">
                                                Email Address
                                            </FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="phone"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-default">
                                                Phone Number
                                            </FormLabel>
                                            <FormControl>
                                                <Input {...field} />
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
                                                Assign Role {form.watch('role')}
                                            </FormLabel>
                                            <FormControl>
                                                <Select
                                                    onValueChange={(value) => {
                                                        field.onChange(value);
                                                    }}
                                                    value={field.value}
                                                >
                                                    <SelectTrigger asChild>
                                                        <Button
                                                            variant={'outline'}
                                                            className="h-11 w-full justify-between"
                                                            size={'sm'}
                                                        >
                                                            <SelectValue placeholder="Select a role" />
                                                            <ChevronDown />
                                                        </Button>
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {userRoles?.data?.map(
                                                            (role) => (
                                                                <SelectItem
                                                                    key={
                                                                        role.id
                                                                    }
                                                                    value={
                                                                        role.id
                                                                    }
                                                                >
                                                                    {role.name}
                                                                </SelectItem>
                                                            ),
                                                        )}
                                                    </SelectContent>
                                                </Select>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                {currentUser?.firstName &&
                                    currentUser?.lastName && (
                                        <div className="grid gap-2">
                                            <Label>Designation</Label>
                                            <Input
                                                disabled
                                                value={
                                                    form.getValues(
                                                        'isSignatory',
                                                    )
                                                        ? 'Signatory'
                                                        : 'Not Signatory'
                                                }
                                            />
                                        </div>
                                    )}
                            </div>

                            {/* If we have user's full name then we are probably editing the values, and therefore we don't need to show below section */}
                            {!currentUser?.firstName &&
                                !currentUser?.lastName && (
                                    <>
                                        <div className="mt-6">
                                            <h4 className="mb-2 text-sm font-medium">
                                                Is this user a signatory?
                                            </h4>
                                            <FormField
                                                control={form.control}
                                                name="isSignatory"
                                                render={({ field }) => (
                                                    <RadioGroup
                                                        onValueChange={(val) =>
                                                            field.onChange(
                                                                val === 'yes',
                                                            )
                                                        }
                                                        defaultValue="no"
                                                        className="flex items-center gap-x-6 pl-5"
                                                    >
                                                        <div className="flex items-center space-x-2">
                                                            <RadioGroupItem value="yes" />
                                                            <span>Yes</span>
                                                        </div>
                                                        <div className="flex items-center space-x-2">
                                                            <RadioGroupItem value="no" />
                                                            <span>No</span>
                                                        </div>
                                                    </RadioGroup>
                                                )}
                                            />
                                        </div>

                                        {isSignatory && (
                                            <div className="space-y-6 pt-6">
                                                <Button className="w-2/12 px-14">
                                                    Enroll
                                                </Button>

                                                {/* Alert */}
                                                <div className="flex gap-4 rounded-xl border border-[#0270BD] bg-[#E6FBFB] p-4 text-[#0270BD]">
                                                    <div>
                                                        <AlertTriangle />
                                                    </div>
                                                    <div>
                                                        <h4 className="text-sm font-semibold">
                                                            Scan the QR code
                                                        </h4>
                                                        <p className="text-xs font-light sm:text-sm sm:font-normal">
                                                            Kindly scan the QR
                                                            code below with your
                                                            phone to proceed and
                                                            complete your
                                                            enrollment process
                                                            on the Nimimi app.
                                                            You are required to
                                                            complete this step
                                                            before moving
                                                            forward.
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* QR Code */}
                                                <div className="flex items-center gap-6">
                                                    <Image
                                                        src="/images/qr-code.png"
                                                        alt="qr code"
                                                        height={144}
                                                        width={144}
                                                    />
                                                    <div>
                                                        <p className="font-semibold">
                                                            Token ID:{' '}
                                                            <span className="text-[#0270BD]">
                                                                abcd1234
                                                            </span>
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        <div className="flex gap-2 pt-6">
                                            <FormField
                                                control={form.control}
                                                name="sendEmail"
                                                render={({ field }) => (
                                                    <Checkbox
                                                        checked={field.value}
                                                        onCheckedChange={
                                                            field.onChange
                                                        }
                                                    />
                                                )}
                                            />
                                            <p className="text-xs font-light sm:text-sm sm:font-normal">
                                                An email will be sent to notify
                                                the new user about their new
                                                account creation and activation
                                                credentials
                                            </p>
                                        </div>
                                    </>
                                )}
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
