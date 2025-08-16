'use client';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAddDeviceMutation } from '@/store/api-slices/moh/programs/uhc/devices/devices-api';
import { toast } from 'sonner';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { deviceSchema, DeviceFormData } from '@/lib/constants/schema';

type Props = {
    openDialog: boolean;
    setOpenDialog: (open: boolean) => void;
};

export default function DeviceAddDialog({ openDialog, setOpenDialog }: Props) {
    const [addDevice] = useAddDeviceMutation();

    const form = useForm<DeviceFormData>({
        resolver: zodResolver(deviceSchema),
        defaultValues: {
            deviceName: '',
            deviceType: '',
            manufacturer: '',
            modelNumber: '',
            operatingSystem: '',
            storageCapacity: '',
            ram: '',
            color: '',
            availableQuantity: 0,
            warrantyPeriod: '',
            dateOfPurchase: '',
            purchasePrice: 0,
            maintenanceRequired: false,
            configureDepreciation: false,
            notes: '',
            maintenanceSchedule: {
                type: '',
                frequency: '',
                notificationReminder: '',
                notes: '',
            },
            depreciation: {
                rate: 0,
                lifespan: 0,
                salvageValue: 0,
            },
        },
    });

    const maintenanceRequired = form.watch('maintenanceRequired');
    const configureDepreciation = form.watch('configureDepreciation');

    const onSubmit = async (data: DeviceFormData) => {
        try {
            await addDevice({
                ...data,
                id: `DEV-${Date.now()}`,
                facilityName: 'Unassigned',
                facilityType: 'Unassigned',
                county: 'Unassigned',
                subCounty: 'Unassigned',
                registrationNumber: 'Unassigned',
                address: 'Unassigned',
                status: 'Pending Assignment',
                dateAdded: new Date().toISOString(),
                workflowStatus: 'Pending',
            }).unwrap();
            toast.success('Device added successfully');
            setOpenDialog(false);
            form.reset();
        } catch (error) {
            console.log(error);
            toast.error('Failed to add device');
        }
    };

    return (
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
            <DialogContent className="max-h-[90vh] max-w-6xl overflow-y-auto">
                <DialogTitle className="text-xl font-semibold"></DialogTitle>

                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-6"
                    >
                        {/* Device Details Section */}
                        <div className="rounded-lg border bg-card p-6 shadow-sm">
                            <h3 className="text-lg font-semibold text-card-foreground">
                                Device Details
                            </h3>
                            <p className="mb-4 text-sm text-muted-foreground">
                                Please provide the details of the device below.
                            </p>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <FormField
                                    control={form.control}
                                    name="deviceName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Device Name</FormLabel>
                                            <FormControl>
                                                <Input {...field} />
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
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="manufacturer"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Device Brand/Manufacturer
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
                                    name="modelNumber"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Model Number</FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="operatingSystem"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Operating System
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
                                    name="storageCapacity"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Storage Capacity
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
                                    name="ram"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>RAM</FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="color"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Color</FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="availableQuantity"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Available Quantity
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    {...field}
                                                    onChange={(e) =>
                                                        field.onChange(
                                                            Number(
                                                                e.target.value,
                                                            ),
                                                        )
                                                    }
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="warrantyPeriod"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Warranty Period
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
                                    name="dateOfPurchase"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Date of Purchase
                                            </FormLabel>
                                            <FormControl>
                                                <Input type="date" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="purchasePrice"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Purchase Price
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    {...field}
                                                    onChange={(e) =>
                                                        field.onChange(
                                                            Number(
                                                                e.target.value,
                                                            ),
                                                        )
                                                    }
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="maintenanceRequired"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Maintenance Required
                                            </FormLabel>
                                            <Select
                                                onValueChange={(value) =>
                                                    field.onChange(
                                                        value === 'yes',
                                                    )
                                                }
                                                value={
                                                    field.value ? 'yes' : 'no'
                                                }
                                            >
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="yes">
                                                        Yes
                                                    </SelectItem>
                                                    <SelectItem value="no">
                                                        No
                                                    </SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="configureDepreciation"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Configure Depreciation Rates
                                            </FormLabel>
                                            <Select
                                                onValueChange={(value) =>
                                                    field.onChange(
                                                        value === 'yes',
                                                    )
                                                }
                                                value={
                                                    field.value ? 'yes' : 'no'
                                                }
                                            >
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="yes">
                                                        Yes
                                                    </SelectItem>
                                                    <SelectItem value="no">
                                                        No
                                                    </SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <FormField
                                control={form.control}
                                name="notes"
                                render={({ field }) => (
                                    <FormItem className="mt-4">
                                        <FormLabel>Notes</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                {...field}
                                                placeholder="Add any additional notes here..."
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        {/* Maintenance Schedule Section */}
                        {maintenanceRequired && (
                            <div className="rounded-lg border bg-card p-6 shadow-sm">
                                <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                                    Add New Maintenance Schedule
                                </h3>
                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <FormField
                                        control={form.control}
                                        name="maintenanceSchedule.type"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Select Maintenance Type
                                                </FormLabel>
                                                <Select
                                                    onValueChange={
                                                        field.onChange
                                                    }
                                                    value={field.value}
                                                >
                                                    <FormControl>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Select type" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="Preventive">
                                                            Preventive
                                                        </SelectItem>
                                                        <SelectItem value="Predictive">
                                                            Predictive
                                                        </SelectItem>
                                                        <SelectItem value="Routine">
                                                            Routine
                                                        </SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="maintenanceSchedule.frequency"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Frequency</FormLabel>
                                                <Select
                                                    onValueChange={
                                                        field.onChange
                                                    }
                                                    value={field.value}
                                                >
                                                    <FormControl>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Select frequency" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="Month">
                                                            Month
                                                        </SelectItem>
                                                        <SelectItem value="Year">
                                                            Year
                                                        </SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="maintenanceSchedule.notificationReminder"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Notification Reminder
                                                </FormLabel>
                                                <FormControl>
                                                    <Input {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <FormField
                                    control={form.control}
                                    name="maintenanceSchedule.notes"
                                    render={({ field }) => (
                                        <FormItem className="mt-4">
                                            <FormLabel>Notes</FormLabel>
                                            <FormControl>
                                                <Textarea
                                                    {...field}
                                                    placeholder="Free text for any relevant maintenance instructions"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        )}

                        {/* Depreciation Section */}
                        {configureDepreciation && (
                            <div className="rounded-lg border bg-card p-6 shadow-sm">
                                <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                                    Configure Depreciation Rates
                                </h3>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <FormField
                                        control={form.control}
                                        name="depreciation.rate"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Depreciation Rate (% per
                                                    Year)
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        type="number"
                                                        {...field}
                                                        onChange={(e) =>
                                                            field.onChange(
                                                                Number(
                                                                    e.target
                                                                        .value,
                                                                ),
                                                            )
                                                        }
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="depreciation.lifespan"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Lifespan (Years)
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        type="number"
                                                        {...field}
                                                        onChange={(e) =>
                                                            field.onChange(
                                                                Number(
                                                                    e.target
                                                                        .value,
                                                                ),
                                                            )
                                                        }
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="depreciation.salvageValue"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Salvage Value (KSh)
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        type="number"
                                                        {...field}
                                                        onChange={(e) =>
                                                            field.onChange(
                                                                Number(
                                                                    e.target
                                                                        .value,
                                                                ),
                                                            )
                                                        }
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="flex justify-between gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => {
                                    setOpenDialog(false);
                                    form.reset();
                                }}
                            >
                                Cancel
                            </Button>
                            <Button type="submit">Add Device</Button>
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
