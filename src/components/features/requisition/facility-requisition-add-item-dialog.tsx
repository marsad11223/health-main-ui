import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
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
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

const formSchema = z.object({
    serviceDeliveryPoint: z
        .string()
        .min(1, 'Service delivery point is required'),
    numberOfStations: z
        .number()
        .min(1, 'Number of stations must be at least 1'),
    quantity: z.number().min(1, 'Quantity must be at least 1'),
    currentStockLevel: z
        .number()
        .min(1, 'Current stock level cannot be negative'),
});

export type FacilityRequisitionItem = z.infer<typeof formSchema>;

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit?: (values: FacilityRequisitionItem) => void;
    defaultValues?: FacilityRequisitionItem;
};

export function FacilityRequisitionAddItemDialog({
    open,
    onOpenChange,
    onSubmit: onSave,
    defaultValues,
}: Props) {
    // 1. Define your form.
    const form = useForm<FacilityRequisitionItem>({
        resolver: zodResolver(formSchema),
        defaultValues: defaultValues || {
            serviceDeliveryPoint: '',
            numberOfStations: 1,
            quantity: 1,
            currentStockLevel: 1,
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        onSave?.(values);
        form.reset();
        onOpenChange(false);
    }
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {defaultValues ? 'View' : 'Add'} Item
                    </DialogTitle>
                    <DialogDescription>Add Unit Request</DialogDescription>
                </DialogHeader>
                {/* Body */}
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-8"
                    >
                        <FormField
                            control={form.control}
                            name="serviceDeliveryPoint"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Service Delivery Point
                                    </FormLabel>
                                    <FormControl>
                                        <Select
                                            onValueChange={field.onChange}
                                            value={field.value}
                                        >
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Select Delivery Point" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Reception">
                                                    Reception
                                                </SelectItem>
                                                <SelectItem value="MCH">
                                                    MCH
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="numberOfStations"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Number of Stations</FormLabel>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            min={1}
                                            type="number"
                                            onChange={(e) => {
                                                const value = e.target.value;
                                                // Ensure the value is a valid number
                                                if (
                                                    value === '' ||
                                                    !isNaN(Number(value))
                                                ) {
                                                    field.onChange(
                                                        Number(value),
                                                    );
                                                }
                                            }}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="quantity"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Quantity</FormLabel>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            type="number"
                                            min={1}
                                            onChange={(e) => {
                                                const value = e.target.value;
                                                // Ensure the value is a valid number
                                                if (
                                                    value === '' ||
                                                    !isNaN(Number(value))
                                                ) {
                                                    field.onChange(
                                                        Number(value),
                                                    );
                                                }
                                            }}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="currentStockLevel"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Devices At Hand</FormLabel>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            type="number"
                                            min={0}
                                            onChange={(e) => {
                                                const value = e.target.value;
                                                // Ensure the value is a valid number
                                                if (
                                                    value === '' ||
                                                    !isNaN(Number(value))
                                                ) {
                                                    field.onChange(
                                                        Number(value),
                                                    );
                                                }
                                            }}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/*  */}
                        <div className="mt-8 flex items-center justify-between gap-2">
                            <Button
                                variant={'outline'}
                                onClick={() => {
                                    form.reset();
                                    onOpenChange(false);
                                }}
                            >
                                Cancel
                            </Button>
                            {!defaultValues && (
                                <Button type="submit">Add Item</Button>
                            )}
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
