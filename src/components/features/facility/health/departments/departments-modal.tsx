import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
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
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Trash2 } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import ConfirmDiaLog from '@/components/common/confirm-dialog';

export const departmentsSchema = z.object({
    departmentName: z.string().min(1, 'Department name is required'),
    description: z.string(),
});

export function DepartmentModal({
    data,
    title,
    open,
    isEdit,
    onFormSubmit,
    onOpenChange,
    handleDelete,
}: {
    title: string;
    data?: any;
    open: boolean;
    isEdit: boolean;
    onFormSubmit?: (open: boolean) => void;
    onOpenChange: (open: boolean) => void;
    handleDelete: (open: boolean) => void;
}) {
    const [openDialog, setOpenDialog] = useState(open);
    const form = useForm({
        resolver: zodResolver(departmentsSchema),
        defaultValues: {
            departmentName: '',
            description: '',
        },
    });

    const onSubmit = (values: any) => {
        console.log('Form Submitted:', values);
        if (onFormSubmit) {
            onFormSubmit(values);
        }
        onOpenChange(false);
    };

    useEffect(() => {
        if (open) {
            form.reset({
                departmentName: data?.departmentName || '',
                description: data?.description || '',
            });
        } else {
            setOpenDialog(false);
        }
    }, [data, open, form]);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                showCloseIcon={false}
                className="max-h-svh max-w-2xl"
            >
                <DialogHeader>
                    <div className="flex items-start justify-between">
                        <DialogTitle className="mb-3">{title}</DialogTitle>

                        {isEdit && (
                            <button onClick={() => setOpenDialog(true)}>
                                <Trash2 className="text-[#D93025]" size={20} />
                            </button>
                        )}
                    </div>
                    <Separator className="mb-4" />

                    {/* Form Starts Here */}
                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className="space-y-4"
                        >
                            <div className="mx-2">
                                {/* Department Name Field */}
                                <FormField
                                    control={form.control}
                                    name="departmentName"
                                    render={({
                                        field,
                                        fieldState: { error },
                                    }) => (
                                        <FormItem>
                                            <FormLabel className="text-gray-700 dark:text-gray-300">
                                                Department Name
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter department name"
                                                    {...field}
                                                    error={error}
                                                />
                                            </FormControl>

                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                {/* Description Field */}
                                <FormField
                                    control={form.control}
                                    name="description"
                                    render={({ field }) => (
                                        <FormItem className="text-left">
                                            <FormLabel className="text-gray-700 dark:text-gray-300">
                                                Description
                                            </FormLabel>
                                            <FormControl>
                                                <Textarea
                                                    placeholder="Enter description"
                                                    {...field}
                                                />
                                            </FormControl>

                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <Separator />

                            {/* Add Button */}
                            <div className="flex items-center justify-between">
                                <Button
                                    variant={'outline'}
                                    type="button"
                                    size={'lg'}
                                    onClick={() => onOpenChange(false)}
                                >
                                    Cancel
                                </Button>

                                <Button size={'lg'} type="submit">
                                    {!isEdit ? 'Add' : 'Edit'}
                                </Button>
                            </div>
                        </form>
                    </Form>
                </DialogHeader>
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
                        handleDelete && handleDelete(data?.departmentName),
                    variant: 'destructive',
                }}
            />
        </Dialog>
    );
}
