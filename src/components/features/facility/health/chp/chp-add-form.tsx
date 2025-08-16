import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { CHPFormSchema } from '@/lib/constants/schema';
import { DataTable } from '@/components/common/data-table';
import { Plus } from 'lucide-react';
import AddBankDialog from './chp-AddBank-Dialog';
import { Label } from '@/components/ui/label';

function CommunityHealthPartnerForm({
    handleFormSubmit,
    onCancel,
}: {
    handleFormSubmit: (data: any) => void;
    onCancel?: () => void;
}) {
    const [handleDialog, setHandleDialog] = useState<any>({
        open: false,
        data: [],
        dialogData: {},
        isEdit: false,
    });

    const form = useForm({
        resolver: zodResolver(CHPFormSchema),
        defaultValues: {
            name: '',
            idNumber: '',
            phoneNumber: '',
            email: '',
            cluster: '',
            isSupervisor: false,
            banks: [],
        },
    });
    const {
        formState: { errors },
        watch,
        setValue,
    } = form;
    const banks = watch('banks');
    const onSubmit = (data: any) => {
        handleFormSubmit(data);
    };

    useEffect(() => {
        setValue('banks', handleDialog.data || []);
    }, [handleDialog.data]);

    const handleBank = (data: any) => {
        let updatedData: any[] = [];

        setHandleDialog((prev: any) => {
            // Check if the department already exists based on ID

            const existingIndex = prev?.data?.findIndex(
                (item: any) => item.id === data.id,
            );

            if (existingIndex !== -1) {
                // Update existing Bank
                updatedData = [...prev?.data];
                updatedData[existingIndex] = {
                    ...updatedData[existingIndex],
                    ...data,
                };

                return {
                    ...prev,
                    data: updatedData,
                    open: false,
                };
            } else {
                // Add new Bank with a unique ID
                const newData = {
                    ...data,
                    id: Date.now(), // Generate new ID
                };
                updatedData = [...prev?.data, newData];

                return {
                    ...prev,
                    data: updatedData,
                    open: false,
                };
            }
        });
    };

    const handleDelete = (accountNumber: string) => {
        setHandleDialog((prev: any) => ({
            ...prev,
            data: prev.data.filter(
                (data: any) => data.accountNumber !== accountNumber,
            ),
            open: false,
            dialogData: {},
            isEdit: false,
        }));
    };

    const handleDialogData = (data: any) => {
        setHandleDialog({
            ...handleDialog,
            open: true,
            dialogData: data,
            isEdit: true,
        });
    };

    const columns = [
        { accessorKey: 'bankName', header: 'Bank Name' },
        { accessorKey: 'accountNumber', header: 'Account Number' },
        {
            id: 'action',
            header: 'Action',
            cell: ({ row }: { row: any }) => (
                <button
                    className="font-semibold text-[#4264D0] hover:text-[#4264D0] focus:outline-none"
                    onClick={() => handleDialogData(row.original)}
                >
                    Edit
                </button>
            ),
            enableSorting: false,
            enableHiding: false,
        },
    ];

    return (
        <div className="pb-4">
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-4"
                >
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field, fieldState: { error } }) => (
                            <FormItem>
                                <FormLabel className="text-[#344054]">
                                    Name*
                                </FormLabel>
                                <FormControl>
                                    <Input
                                        {...field}
                                        placeholder="Enter Name"
                                        error={error}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="idNumber"
                        render={({ field, fieldState: { error } }) => (
                            <FormItem>
                                <FormLabel className="text-[#344054]">
                                    ID Number*
                                </FormLabel>
                                <FormControl>
                                    <Input
                                        type="number"
                                        error={error}
                                        {...field}
                                        placeholder="Enter ID"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="phoneNumber"
                        render={({ field, fieldState: { error } }) => (
                            <FormItem>
                                <FormLabel className="text-[#344054]">
                                    Phone Number*
                                </FormLabel>
                                <FormControl>
                                    <Input
                                        {...field}
                                        error={error}
                                        type="tel"
                                        placeholder="Enter Phone Number"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field, fieldState: { error } }) => (
                            <FormItem>
                                <FormLabel className="text-[#344054]">
                                    Email
                                </FormLabel>
                                <FormControl>
                                    <Input
                                        error={error}
                                        {...field}
                                        placeholder="Enter email"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="cluster"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-[#344054]">
                                    Assign Cluster
                                </FormLabel>
                                <FormControl>
                                    <Select onValueChange={field.onChange}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Cluster" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Cluster A">
                                                Cluster A
                                            </SelectItem>
                                            <SelectItem value="Cluster B">
                                                Cluster B
                                            </SelectItem>
                                            <SelectItem value="Cluster C">
                                                Cluster C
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
                        name="isSupervisor"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-[#344054]">
                                    Is supervisor?
                                </FormLabel>
                                <FormControl>
                                    <RadioGroup
                                        defaultValue="yes"
                                        onValueChange={(value) =>
                                            field.onChange(value === 'yes')
                                        }
                                        className="flex space-x-4"
                                    >
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem
                                                value="yes"
                                                id="yes"
                                            />
                                            <Label htmlFor="yes">Yes</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem
                                                value="no"
                                                id="no"
                                            />
                                            <Label htmlFor="no">No</Label>
                                        </div>
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <section className="">
                        <div className="flex items-center justify-between">
                            <h4 className="text-lg font-semibold">Add Bank</h4>

                            <Button
                                size={'sm'}
                                type="button"
                                onClick={() =>
                                    setHandleDialog &&
                                    setHandleDialog({
                                        ...handleDialog,
                                        open: true,
                                        dialogData: {},
                                        isEdit: false,
                                    })
                                }
                            >
                                <Plus strokeWidth={2.5} />
                                <span>Add</span>
                            </Button>
                        </div>

                        <DataTable
                            border={false}
                            containerClassName="!rounded-xl border border-gray-200 p-0 my-3"
                            columns={columns || []}
                            data={handleDialog?.data || []}
                            loading={false}
                        />
                        {errors['banks'] && banks.length === 0 && (
                            <div className="text-sm text-red-500">
                                {errors['banks']?.message}
                            </div>
                        )}
                    </section>

                    <div className="flex justify-between">
                        <Button
                            variant={'outline'}
                            type="button"
                            className="mt-4"
                            onClick={onCancel}
                        >
                            Cancel
                        </Button>

                        <Button type="submit" className="mt-4">
                            Submit
                        </Button>
                    </div>
                </form>
            </Form>

            <AddBankDialog
                open={handleDialog?.open ?? false}
                setOpen={(value: boolean) =>
                    setHandleDialog((prev: any) => ({
                        ...prev,
                        open: value,
                    }))
                }
                handleBank={handleBank}
                dialogData={handleDialog?.dialogData ?? {}}
                edit={handleDialog?.isEdit ?? false}
                handleDelete={handleDelete}
            />
        </div>
    );
}

export default CommunityHealthPartnerForm;
