import React, { useEffect, useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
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
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Loader } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import assetData from '../data.json';
import {
    useAddMaintenanceScheduleMutation,
    useUpdateMaintenanceScheduleMutation,
} from '@/store/api-slices/facility-owner/assets/maintainance-schedules-api';
import { toast } from 'sonner';

const maintenanceTypes = [
    { value: 'Preventive', label: 'Preventive' },
    { value: 'Predictive', label: 'Predictive' },
    { value: 'Routine', label: 'Routine' },
];
const frequencies = [
    { value: 'Monthly', label: 'Monthly' },
    { value: 'Quarterly', label: 'Quarterly' },
    { value: 'Yearly', label: 'Yearly' },
];

const formSchema = z.object({
    scheduleId: z.string().optional(), // This will be generated on POST
    serialNumber: z.string().min(1, 'Serial Number is required'),
    assetName: z.string().min(1, 'Asset Name is required'),
    assetCategory: z.string().min(1, 'Asset Category is required'),
    assetType: z.string().min(1, 'Asset Type is required'),
    maintenanceType: z.string().min(1, 'Maintenance Type is required'),
    frequency: z.string().min(1, 'Frequency is required'),
    notificationReminder: z.string().min(1),
    notes: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    mode: 'add' | 'edit';
    initialData?: Partial<FormData>;
    isLoading?: boolean;
};

export default function MaintenanceScheduleModal({
    open,
    onOpenChange,
    mode = 'add',
    initialData = {},
}: Props) {
    const [assets, setAssets] = useState<any[]>([]);

    const [addSchedule, { isLoading: isAddLoading }] =
        useAddMaintenanceScheduleMutation();

    const [updateSchedule, { isLoading: isUpdateLoading }] =
        useUpdateMaintenanceScheduleMutation();

    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        mode: 'onChange',
        defaultValues: {
            assetName: '',
            assetCategory: '',
            assetType: '',
            maintenanceType: '',
            frequency: '',
            notificationReminder: '',
            notes: '',
            scheduleId: '',
        },
    });

    useEffect(() => {
        if (open && mode === 'edit' && initialData) {
            form.reset(initialData);
        } else if (open && mode === 'add') {
            form.reset({
                assetName: '',
                assetCategory: '',
                assetType: '',
                maintenanceType: '',
                frequency: '',
                notificationReminder: '',
                notes: '',
                scheduleId: '',
            });
        }
    }, [open, mode, initialData, form]);

    useEffect(() => {
        setAssets(assetData);
    }, []);

    useEffect(() => {
        if (form.watch('serialNumber')) {
            const found = assets.find(
                (a) => a.serialNumber === form.watch('serialNumber'),
            );
            if (found) {
                form.setValue('assetName', found.assetName);
                form.setValue('assetCategory', found.assetCategory);
                form.setValue('assetType', found.assetType);
            }
        }
    }, [form.watch('serialNumber'), assets]);

    const handleSubmit = async (data: FormData) => {
        if (mode === 'add') {
            const lastId = 0; // This will be handled by the backend
            const scheduleId = `MS${String(lastId + 1).padStart(3, '0')}`;
            try {
                const result = await addSchedule({
                    ...data,
                    scheduleId,
                });
                if (result) {
                    onOpenChange(false);
                    toast.success('Maintenance schedule added successfully');
                }
            } catch (error) {
                console.error('Failed to add maintenance schedule:', error);
                toast.error('Failed to add maintenance schedule');
            }
        } else if (mode === 'edit' && initialData?.scheduleId) {
            try {
                const result = await updateSchedule({
                    ...data,
                    scheduleId: initialData.scheduleId,
                });
                if (result) {
                    onOpenChange(false);
                    toast.success('Maintenance schedule updated successfully');
                }
            } catch (error) {
                console.error('Failed to update maintenance schedule:', error);
                toast.error('Failed to update maintenance schedule');
            }
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl" showCloseIcon>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)}>
                        <DialogHeader>
                            <DialogTitle className="mb-3">
                                {mode === 'add'
                                    ? 'Add Maintenance Schedule'
                                    : 'Edit Maintenance Schedule'}
                            </DialogTitle>
                            <DialogDescription className="hidden">
                                {mode === 'add'
                                    ? 'Add a new maintenance schedule'
                                    : 'Edit maintenance schedule'}
                            </DialogDescription>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-lg border p-4">
                                {mode === 'edit' && (
                                    <FormField
                                        control={form.control}
                                        name="scheduleId"
                                        render={({ field }) => (
                                            <FormItem className="">
                                                <FormLabel>
                                                    Schedule ID
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        {...field}
                                                        disabled
                                                    />
                                                </FormControl>
                                            </FormItem>
                                        )}
                                    />
                                )}
                                <FormField
                                    control={form.control}
                                    name="serialNumber"
                                    render={({ field }) => (
                                        <FormItem className="">
                                            <FormLabel>Serial Number</FormLabel>
                                            <FormControl>
                                                {/* instead of combox lets do it with dropdown list  */}
                                                <Select
                                                    onValueChange={
                                                        field.onChange
                                                    }
                                                    defaultValue={field.value}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select serial number" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {assets.map((a) => (
                                                            <SelectItem
                                                                key={
                                                                    a.serialNumber
                                                                }
                                                                value={
                                                                    a.serialNumber
                                                                }
                                                            >
                                                                {a.serialNumber}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="assetName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Asset Name</FormLabel>
                                            <FormControl>
                                                <Input {...field} disabled />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="assetCategory"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Asset Category
                                            </FormLabel>
                                            <FormControl>
                                                <Input {...field} disabled />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="assetType"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Asset Type</FormLabel>
                                            <FormControl>
                                                <Input {...field} disabled />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="maintenanceType"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Maintenance Type
                                            </FormLabel>
                                            <FormControl>
                                                <Select
                                                    value={field.value}
                                                    onValueChange={
                                                        field.onChange
                                                    }
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select type" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {maintenanceTypes.map(
                                                            (type) => (
                                                                <SelectItem
                                                                    key={
                                                                        type.value
                                                                    }
                                                                    value={
                                                                        type.value
                                                                    }
                                                                >
                                                                    {type.label}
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
                                    name="frequency"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Frequency</FormLabel>
                                            <FormControl>
                                                <Select
                                                    value={field.value}
                                                    onValueChange={
                                                        field.onChange
                                                    }
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select frequency" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {frequencies.map(
                                                            (freq) => (
                                                                <SelectItem
                                                                    key={
                                                                        freq.value
                                                                    }
                                                                    value={
                                                                        freq.value
                                                                    }
                                                                >
                                                                    {freq.label}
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
                                    name="notificationReminder"
                                    render={({ field }) => (
                                        <FormItem className="col-span-2">
                                            <FormLabel>
                                                Notification Reminder
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    {...field}
                                                    placeholder="e.g. 7 days before"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="notes"
                                    render={({ field }) => (
                                        <FormItem className="col-span-2">
                                            <FormLabel>Notes</FormLabel>
                                            <FormControl>
                                                <Textarea
                                                    {...field}
                                                    rows={2}
                                                    placeholder="Add notes..."
                                                />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </DialogHeader>
                        <DialogFooter>
                            <div className="mt-4 flex w-full justify-between">
                                <Button
                                    type="button"
                                    variant={'outline'}
                                    onClick={() => onOpenChange(false)}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit">
                                    {isAddLoading || isUpdateLoading ? (
                                        <Loader className="animate-spin" />
                                    ) : mode === 'add' ? (
                                        'Submit'
                                    ) : (
                                        'Save'
                                    )}
                                </Button>
                            </div>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
