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
import { serviceOfferedSchema } from '@/lib/constants/schema';
import ConfirmDiaLog from '@/components/common/confirm-dialog';

export function AddServiceOffer({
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
    const [addServiceOffer, setServiceOffer] = useState(open);

    const formDefaultValues = useMemo(
        () => ({
            id: isEdit ? String(data?.id) : undefined,
            services: data?.services || '',
            servicePoint: data?.servicePoint || '',
            numberofStations: data?.numberofStations?.toString() || '0',
        }),
        [data, isEdit],
    );
    const form = useForm({
        resolver: zodResolver(serviceOfferedSchema),
        defaultValues: formDefaultValues,
    });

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
            setServiceOffer(false);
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
                        <button onClick={() => setServiceOffer(true)}>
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
                                name="services"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-700 dark:text-gray-300">
                                            Services
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter Services"
                                                {...field}
                                            />
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* department Field */}
                            <FormField
                                control={form.control}
                                name="servicePoint"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-700 dark:text-gray-300">
                                            Service Point
                                        </FormLabel>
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

                            <FormField
                                control={form.control}
                                name="numberofStations"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-700 dark:text-gray-300">
                                            Number of Stations
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter Number of Stations"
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

                            <Button
                                size={'lg'}
                                type="button"
                                onClick={form.handleSubmit(onSubmit)}
                            >
                                {!isEdit ? 'Add' : 'Edit'}
                            </Button>
                        </div>
                    </form>
                </Form>
            </DialogContent>

            <ConfirmDiaLog
                title={'Delete Service'}
                description={'Are you sure you want to delete this Service?'}
                open={addServiceOffer}
                onOpenChange={setServiceOffer}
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
