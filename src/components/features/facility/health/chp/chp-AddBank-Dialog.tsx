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
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { CHPBankFormSchema } from '@/lib/constants/schema';
import { Trash } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useEffect, useState } from 'react';
import ConfirmDiaLog from '@/components/common/confirm-dialog';

export default function AddBankDialog({
    open,
    setOpen,
    dialogData,
    handleBank,
    edit,
    handleDelete,
}: {
    open: boolean;
    setOpen: (open: boolean) => void;
    handleBank?: (data: any) => void;
    dialogData?: any;
    edit?: boolean;
    handleDelete?: (accountName: string) => void;
}) {
    const [openDialog, setOpenDialog] = useState(false);

    const form = useForm({
        resolver: zodResolver(CHPBankFormSchema),
        defaultValues: {
            id: edit ? dialogData?.id : undefined,
            bankName: dialogData?.bankName || '',
            branchName: dialogData?.branchName || '',
            accountName: dialogData?.accountName || '',
            accountNumber: dialogData?.accountNumber || '',
        },
    });

    const onSubmit = (data: any) => {
        if (handleBank) {
            handleBank(data);
        }
        form.reset();
    };

    const handleCloseDialog = () => {
        setOpen(false);
        form.reset({
            id: undefined,
            bankName: '',
            branchName: '',
            accountName: '',
            accountNumber: '',
        });
    };

    useEffect(() => {
        form.reset({
            id: edit ? dialogData?.id : undefined,
            bankName: dialogData?.bankName || '',
            branchName: dialogData?.branchName || '',
            accountName: dialogData?.accountName || '',
            accountNumber: dialogData?.accountNumber || '',
        });
    }, [dialogData, form, edit]);

    useEffect(() => {
        if (!open) {
            setOpenDialog(false);
        }
    }, [open]);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent showCloseIcon={false}>
                <DialogHeader className="flex flex-row items-center justify-between">
                    <DialogTitle>{edit ? 'Edit' : 'Add'} Bank</DialogTitle>
                    {edit && (
                        <button onClick={() => setOpenDialog(true)}>
                            <Trash className="text-[#D93025]" size={20} />
                        </button>
                    )}
                </DialogHeader>
                <Separator className="my-3" />
                <Form {...form}>
                    <form className="mx-1 space-y-4">
                        <FormField
                            control={form.control}
                            name="bankName"
                            render={({ field, fieldState: { error } }) => (
                                <FormItem>
                                    <FormLabel className="text-gay-700 text-sm font-medium">
                                        Bank Name
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter Name"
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
                            name="branchName"
                            render={({ field, fieldState: { error } }) => (
                                <FormItem>
                                    <FormLabel className="text-gay-700 text-sm font-medium">
                                        Branch Name
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter Name"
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
                            name="accountName"
                            render={({ field, fieldState: { error } }) => (
                                <FormItem>
                                    <FormLabel className="text-gay-700 text-sm font-medium">
                                        Account Name
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter Account Name"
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
                            name="accountNumber"
                            render={({ field, fieldState: { error } }) => (
                                <FormItem>
                                    <FormLabel className="text-gay-700 text-sm font-medium">
                                        Account Number
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter Account Number"
                                            {...field}
                                            error={error}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Separator className="my-3" />
                        <DialogFooter>
                            <div className="flex w-full justify-between">
                                <Button
                                    variant="outline"
                                    type="button"
                                    size={'lg'}
                                    onClick={handleCloseDialog}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    size={'lg'}
                                    type="button"
                                    onClick={form.handleSubmit(onSubmit)}
                                >
                                    Add
                                </Button>
                            </div>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>

            <ConfirmDiaLog
                title={'Delete Bank'}
                description={'Are you sure you want to delete this bank?'}
                open={openDialog}
                onOpenChange={setOpenDialog}
                confirmButtonProps={{
                    children: (
                        <>
                            <p>Delete</p>
                        </>
                    ),
                    onClick: () =>
                        handleDelete && handleDelete(dialogData?.accountNumber),
                    variant: 'destructive',
                }}
            />
        </Dialog>
    );
}
