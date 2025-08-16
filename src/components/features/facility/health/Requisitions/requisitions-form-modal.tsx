import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { RequisitionSchema, requisitionSchema } from '@/lib/constants/schema';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { useEffect } from 'react';
import { Separator } from '@/components/ui/separator';

export default function RequisitionsFormModal({
    data,
    title,
    open,
    isView = true,
    onOpenChange,
    onFormSubmit,
}: {
    title: string;
    data?: any;
    open: boolean;
    isView: boolean;
    onOpenChange: (open: boolean) => void;
    onFormSubmit: (open: boolean) => void;
}) {
    const form = useForm<RequisitionSchema>({
        resolver: zodResolver(requisitionSchema),
        defaultValues: {
            requisitionNumber: data?.requisitionNumber || '',
            description: data?.description || '',
            requisitionDate: data?.requisitionDate || '',
            facilityCode: data?.facilityCode || '',
            facilityName: data?.facilityName || '',
            itemName: data?.itemName || '',
            itemDescription: data?.itemDescription || '',
            itemQuantity: data?.itemQuantity || 0,
        },
    });

    const onSubmit = (data: any) => {
        console.log(data);
        if (onFormSubmit) {
            onFormSubmit(data);
        }
        onOpenChange(false);
        // API call or form processing logic here
    };

    useEffect(() => {
        if (open) {
            form.reset({
                requisitionNumber: data?.requisitionNumber || '',
                description: data?.description || '',
                requisitionDate: data?.requisitionDate || '',
                facilityCode: data?.facilityCode || '',
                facilityName: data?.facilityName || '',
                itemName: data?.itemName || '',
                itemDescription: data?.itemDescription || '',
                itemQuantity: data?.itemQuantity || 0,
            });
        }
    }, [data, open, form]);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                showCloseIcon={false}
                className="max-h-svh max-w-2xl"
            >
                <DialogHeader className="flex flex-row items-start justify-between">
                    <DialogTitle className="mb-3">{title}</DialogTitle>
                </DialogHeader>
                <Separator />

                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="mx-3 my-4 space-y-3"
                    >
                        <FormField
                            control={form.control}
                            name="requisitionNumber"
                            render={({ field, fieldState: { error } }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700 dark:text-gray-300">
                                        Requisition Number
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter requisition number"
                                            {...field}
                                            error={error}
                                            readOnly={!isView}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700 dark:text-gray-300">
                                        Requisition Description
                                    </FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Enter requisition description"
                                            {...field}
                                            readOnly={!isView}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="requisitionDate"
                            render={({ field, fieldState: { error } }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700 dark:text-gray-300">
                                        Requisition Date
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            type="date"
                                            placeholder="Enter requisition date"
                                            error={error}
                                            {...field}
                                            readOnly={!isView}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="facilityCode"
                            render={({ field, fieldState: { error } }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700 dark:text-gray-300">
                                        Facility Code
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter facility code"
                                            error={error}
                                            {...field}
                                            readOnly={!isView}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="facilityName"
                            render={({ field, fieldState: { error } }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700 dark:text-gray-300">
                                        Facility Name
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter facility name"
                                            error={error}
                                            {...field}
                                            readOnly={!isView}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="itemName"
                            render={({ field, fieldState: { error } }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700 dark:text-gray-300">
                                        Item Name
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter item name"
                                            error={error}
                                            {...field}
                                            readOnly={!isView}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="itemDescription"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700 dark:text-gray-300">
                                        Item Description
                                    </FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Enter item description"
                                            {...field}
                                            readOnly={!isView}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="itemQuantity"
                            render={({ field, fieldState: { error } }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-700 dark:text-gray-300">
                                        Item Quantity
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            placeholder="Enter item quantity"
                                            error={error}
                                            readOnly={!isView}
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex justify-between space-x-4">
                            <Button
                                size={'lg'}
                                type="button"
                                variant="outline"
                                onClick={() => onOpenChange(false)}
                            >
                                Cancel
                            </Button>
                            {isView && <Button type="submit">Submit</Button>}
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
