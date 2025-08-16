import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import React from 'react';

const formSchema = z.object({
    itemName: z.string().min(1, { message: 'Item name is required' }),
    itemCode: z.string().min(1, { message: 'Item code is required' }),
    serialNumber: z.string().optional(),
    serial2: z.string().optional(),
    simSerial: z.string().optional(),
    deviceType: z.string().optional(),
    partNumber: z.string().optional(),
    description: z.string().optional(),
});

export type DeliveryItem = z.infer<typeof formSchema>;

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit?: (values: z.infer<typeof formSchema>) => void;
    editingItem?: z.infer<typeof formSchema>;
    deliveryItems: { itemName: string; itemCode: string }[];
};

export function DeliveryNoteAddItemDialog({
    open,
    onOpenChange,
    onSubmit: onSave,
    editingItem,
    deliveryItems,
}: Props) {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            itemName: '',
            itemCode: '',
            serialNumber: '',
            serial2: '',
            simSerial: '',
            deviceType: '',
            partNumber: '',
            description: '',
        },
    });

    // Reset form when editing item changes
    React.useEffect(() => {
        if (editingItem) {
            form.reset(editingItem);
        } else {
            form.reset({
                itemName: '',
                serialNumber: '',
                serial2: '',
                simSerial: '',
                deviceType: '',
                partNumber: '',
                description: '',
            });
        }
    }, [editingItem, form]);

    function onSubmit(values: z.infer<typeof formSchema>) {
        onSave?.(values);
        form.reset();
        onOpenChange(false);
    }
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>
                        {editingItem ? 'Edit Item' : 'Add Item'}
                    </DialogTitle>
                </DialogHeader>

                <div className="pt-6">
                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className="space-y-5"
                        >
                            <FormField
                                control={form.control}
                                name="itemName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Item Name</FormLabel>
                                        <FormControl>
                                            <Select
                                                onValueChange={(value) => {
                                                    const selected =
                                                        deliveryItems.find(
                                                            (item) =>
                                                                item.itemName ===
                                                                value,
                                                        );
                                                    form.setValue(
                                                        'itemName',
                                                        selected?.itemName ||
                                                            '',
                                                    );
                                                    form.setValue(
                                                        'itemCode',
                                                        selected?.itemCode ||
                                                            '',
                                                    );
                                                }}
                                                value={field.value}
                                            >
                                                <SelectTrigger className="w-full">
                                                    <SelectValue placeholder="Select Item" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {deliveryItems.map(
                                                        (item) => (
                                                            <SelectItem
                                                                key={
                                                                    item.itemCode
                                                                }
                                                                value={
                                                                    item.itemName
                                                                }
                                                            >
                                                                {item.itemName}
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
                            <FormField
                                control={form.control}
                                name="serialNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Serial Number</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter serial number"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="serial2"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Serial 2</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter serial 2"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="simSerial"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Sim Serial</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter sim serial"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="deviceType"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Device Type</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter device type"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="partNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Part Number</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter part number"
                                                {...field}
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
                                        <FormLabel>Description</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter description"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="text-right">
                                <Button type="submit" size={'sm'}>
                                    {editingItem ? 'Update' : 'Add'}
                                </Button>
                            </div>
                        </form>
                    </Form>
                </div>
            </DialogContent>
        </Dialog>
    );
}
