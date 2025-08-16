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
import { employeeAssetsSchema } from '@/lib/constants/schema';
import { Input } from '@/components/ui/input';
import { FACILITY_OWNER_DB } from '@/data/facilityOwner';

const facityData = FACILITY_OWNER_DB.facility;
export default function AddAssetsDialog({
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
        resolver: zodResolver(employeeAssetsSchema),
        defaultValues: {
            id: edit ? dialogData?.id : undefined,
            facilityName: dialogData?.facilityName || '',
            facilityType: dialogData?.facilityType || '',
            kephLevel: dialogData?.kephLevel || '',
            startDate: dialogData?.startDate || '',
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
            facilityName: '',
            facilityType: '',
            kephLevel: '',
            startDate: '',
        });
    };

    useEffect(() => {
        form.reset({
            id: edit ? dialogData?.id : undefined,
            facilityName: dialogData?.facilityName || '',
            facilityType: dialogData?.facilityType || '',
            kephLevel: dialogData?.kephLevel || '',
            startDate: dialogData?.startDate || '',
        });
    }, [dialogData, form, edit]);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent showCloseIcon={false}>
                <DialogHeader className="flex flex-row items-center justify-between">
                    <DialogTitle>
                        {edit ? 'Edit Assigned' : 'Assign'} Facility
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
                            name="facilityName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gay-700 text-sm font-medium">
                                        Facility Name
                                    </FormLabel>
                                    <FormControl>
                                        <Select
                                            onValueChange={(value) => {
                                                const selectedFacility =
                                                    facityData.find(
                                                        (f) =>
                                                            f.facilityName ===
                                                            value,
                                                    );
                                                if (selectedFacility) {
                                                    form.setValue(
                                                        'facilityName',
                                                        selectedFacility.facilityName,
                                                    );
                                                    form.setValue(
                                                        'facilityType',
                                                        selectedFacility.facilityType,
                                                    );
                                                    form.setValue(
                                                        'kephLevel',
                                                        selectedFacility.kephLevel,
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
                                                {facityData.map((facility) => (
                                                    <SelectItem
                                                        key={
                                                            facility.facilityName
                                                        }
                                                        value={
                                                            facility.facilityName
                                                        }
                                                    >
                                                        {facility.facilityName}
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
                            name="startDate"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gay-700 text-sm font-medium">
                                        Start Date
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            type="date"
                                            required
                                            {...field}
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
