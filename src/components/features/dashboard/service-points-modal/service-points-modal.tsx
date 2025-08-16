import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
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
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Trash2 } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { servicePointsSchema } from '@/lib/constants/schema';
import ConfirmDiaLog from '@/components/common/confirm-dialog';

export function ServicePointsModal({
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
    onFormSubmit: (open: boolean) => void;
    onOpenChange: (open: boolean) => void;
    handleDelete: (open: boolean) => void;
}) {
    const [addServicePoint, setServicePoints] = useState(open);

    const formDefaultValues = useMemo(
        () => ({
            id: isEdit ? String(data?.id) : undefined,
            servicePointName: data?.servicePointName || '',
            department: data?.department || '',
            numberofStations: data?.numberofStations?.toString() || '0',
            numberofShifts: data?.numberofShifts?.toString() || '0',
            shifts: data?.shifts || 'no',
        }),
        [data, isEdit],
    );
    const form = useForm({
        resolver: zodResolver(servicePointsSchema),
        defaultValues: formDefaultValues,
    });

    const {
        formState: { errors },
    } = form;
    const onSubmit = (values: any) => {
        if (onFormSubmit) {
            onFormSubmit(values);
        }
        onOpenChange(false);
    };

    useEffect(() => {
        if (open) {
            form.reset(formDefaultValues);
        } else {
            setServicePoints(false);
        }
    }, [open, form, formDefaultValues]);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                showCloseIcon={false}
                className="max-h-svh max-w-2xl"
            >
                <DialogHeader className="flex flex-row items-start justify-between">
                    <DialogTitle className="mb-3">{title}</DialogTitle>
                    <DialogDescription className="sr-only">
                        Service points add dialog
                    </DialogDescription>

                    {isEdit && (
                        <button onClick={() => setServicePoints(true)}>
                            <Trash2 className="text-[#D93025]" size={20} />
                        </button>
                    )}
                </DialogHeader>

                {/* Form Starts Here */}
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-4"
                    >
                        <div className="mx-2 space-y-4">
                            {/* Department Name Field */}
                            <FormField
                                control={form.control}
                                name="servicePointName"
                                render={({ field, fieldState: { error } }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-700 dark:text-gray-300">
                                            Service Point Name
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter Service Point Name"
                                                {...field}
                                                error={error}
                                            />
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* department Field */}
                            <FormField
                                control={form.control}
                                name="department"
                                render={({ field, fieldState: { error } }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-700 dark:text-gray-300">
                                            Department
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter description"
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
                                name="numberofStations"
                                render={({ field, fieldState: { error } }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-700 dark:text-gray-300">
                                            Number of Stations
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter Number of Stations"
                                                {...field}
                                                error={error}
                                            />
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="col-span-full flex flex-col space-y-2">
                                <Label>Shifts Available?</Label>
                                <RadioGroup
                                    className="flex items-center space-x-2"
                                    onValueChange={(val) =>
                                        form.setValue('shifts', val as any)
                                    }
                                    defaultValue={form.getValues('shifts')}
                                >
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="yes" id="yes" />
                                        <Label htmlFor="yes">Yes</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="no" id="no" />
                                        <Label htmlFor="no">No</Label>
                                    </div>
                                </RadioGroup>

                                <span className="clear-both block w-full text-sm text-red-500">
                                    {errors &&
                                        errors['shifts']?.message &&
                                        String(errors['shifts']?.message)}
                                </span>
                            </div>
                            {form.watch('shifts') === 'yes' && (
                                <FormField
                                    control={form.control}
                                    name="numberofShifts"
                                    render={({
                                        field,
                                        fieldState: { error },
                                    }) => (
                                        <FormItem>
                                            <FormLabel className="text-gray-700 dark:text-gray-300">
                                                Number of Shifts
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter Number of Shifts"
                                                    {...field}
                                                    error={error}
                                                />
                                            </FormControl>

                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            )}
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
            </DialogContent>

            <ConfirmDiaLog
                title={'Delete Service'}
                description={'Are you sure you want to delete this Service?'}
                open={addServicePoint}
                onOpenChange={setServicePoints}
                confirmButtonProps={{
                    children: (
                        <>
                            <p>Delete</p>
                        </>
                    ),
                    onClick: () =>
                        handleDelete && handleDelete(data?.servicePointName),
                    variant: 'destructive',
                }}
            />
        </Dialog>
    );
}
