'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useEffect } from 'react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { rolesSchema } from '@/lib/constants/schema';

const rolesData = [
    'Gynagologist',
    'Head of Gynagolist Department',
    'Pediatrician',
    'Surgeon',
    'Dentist',
];

export default function AddRoleDialog({
    open,
    setOpen,
    dialogData,
    handleSubmit,
    edit,
}: {
    open: boolean;
    setOpen: (open: boolean) => void;
    handleSubmit?: (data: any) => void;
    dialogData?: any;
    edit?: boolean;
}) {
    const form = useForm({
        resolver: zodResolver(rolesSchema),
        defaultValues: {
            id: edit ? dialogData?.id : undefined,
            role: dialogData?.role || '',
        },
    });

    const onSubmit = (data: any, e: any) => {
        e.preventDefault();
        e.stopPropagation();
        if (handleSubmit) {
            handleSubmit(data);
        }
        form.reset();
    };

    const handleCloseDialog = () => {
        setOpen(false);
        form.reset({
            id: edit ? dialogData?.id : undefined,
            role: '',
        });
    };

    useEffect(() => {
        form.reset({
            id: edit ? dialogData?.id : undefined,
            role: dialogData?.role || '',
        });
    }, [dialogData, form, edit]);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent showCloseIcon={false}>
                <DialogHeader className="flex flex-row items-center justify-between">
                    <DialogTitle>
                        {edit ? 'Edit Assigned' : 'Assign'} Role
                    </DialogTitle>
                </DialogHeader>
                <Separator className="my-3" />
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="mx-1 space-y-4"
                    >
                        <FormField
                            control={form.control}
                            name="role"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gay-700 text-sm font-medium">
                                        Name of Role
                                    </FormLabel>
                                    <FormControl>
                                        <Select
                                            onValueChange={(value) => {
                                                const selectedRole =
                                                    rolesData.find(
                                                        (f) => f === value,
                                                    );
                                                if (selectedRole) {
                                                    form.setValue(
                                                        'role',
                                                        selectedRole,
                                                    );
                                                }
                                            }}
                                            defaultValue={field.value}
                                        >
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select facility" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {rolesData.map((role) => (
                                                    <SelectItem
                                                        key={role}
                                                        value={role}
                                                    >
                                                        {role}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Separator className="my-3" />
                        <DialogFooter>
                            <div className="flex w-full justify-between">
                                <Button
                                    variant="ghost"
                                    type="button"
                                    size={'sm'}
                                    onClick={handleCloseDialog}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    size={'sm'}
                                    type="button" // keep the type as button
                                    onClick={form.handleSubmit(onSubmit)}
                                >
                                    {edit ? 'Update' : 'Assign'}
                                </Button>
                            </div>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
