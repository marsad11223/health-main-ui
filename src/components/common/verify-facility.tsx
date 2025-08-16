import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
    Select,
    SelectTrigger,
    SelectContent,
    SelectItem,
    SelectValue,
} from '@/components/ui/select';
import { zodResolver } from '@hookform/resolvers/zod';
import { FacilityVerify, FacilityVerifySchema } from '@/lib/constants/schema';

const VerifyHealthFacilityDialog = ({
    open,
    onOpenChange,
    onAccept,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onAccept?: () => void;
}) => {
    const [loading, setLoading] = useState(false);

    const form = useForm<FacilityVerify>({
        resolver: zodResolver(FacilityVerifySchema),
        defaultValues: {
            isRegistered: 'yes',
            identificationType: '',
            identificationNumber: '',
        },
    });

    const isRegistered = form.watch('isRegistered');

    const onSubmit = (data: FacilityVerify) => {
        setLoading(true);
        setTimeout(() => {
            console.log('Form Submitted:', data);
            setLoading(false);
            onOpenChange(false);
            onAccept?.();
        }, 1000);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="">
                <DialogHeader>
                    <DialogTitle>Add a Health Facility</DialogTitle>
                </DialogHeader>

                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="mx-2 space-y-4"
                    >
                        {/* Is Registered */}
                        <FormField
                            control={form.control}
                            name="isRegistered"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Is the Facility already Registered?
                                    </FormLabel>
                                    <FormControl>
                                        <RadioGroup
                                            onValueChange={field.onChange}
                                            value={field.value}
                                            className="flex items-center gap-4"
                                        >
                                            <FormItem className="flex items-center !space-y-0 space-x-2">
                                                <FormControl>
                                                    <RadioGroupItem value="yes" />
                                                </FormControl>
                                                <FormLabel className="m-0">
                                                    Yes
                                                </FormLabel>
                                            </FormItem>
                                            <FormItem className="flex items-center !space-y-0 space-x-2">
                                                <FormControl>
                                                    <RadioGroupItem value="no" />
                                                </FormControl>
                                                <FormLabel>No</FormLabel>
                                            </FormItem>
                                        </RadioGroup>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {isRegistered === 'yes' && (
                            <>
                                {/* Identification Type */}
                                <FormField
                                    control={form.control}
                                    name="identificationType"
                                    rules={{
                                        required:
                                            'Identification type is required.',
                                    }}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Select Identification Type
                                            </FormLabel>
                                            <Select
                                                onValueChange={field.onChange}
                                                value={field.value}
                                            >
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select Type" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="Facility ID Number">
                                                        Facility ID Number
                                                    </SelectItem>
                                                    <SelectItem value="Facility Code">
                                                        Facility Code
                                                    </SelectItem>
                                                    <SelectItem value="Facility Health Record">
                                                        Facility Health Record
                                                    </SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                {/* Identification Number */}
                                <FormField
                                    control={form.control}
                                    name="identificationNumber"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Enter Identification Number
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter Identification Number"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </>
                        )}

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => onOpenChange(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={loading || isRegistered === 'no'}
                            >
                                {loading ? 'Processing...' : 'Proceed'}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
};

export default VerifyHealthFacilityDialog;
