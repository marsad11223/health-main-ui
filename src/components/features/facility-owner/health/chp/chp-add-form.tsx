import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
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
import { Input } from '@/components/ui/input';

function CommunityHealthPartnerForm({
    handleFormSubmit,
    onOpenChange,
}: {
    handleFormSubmit: (data: any) => void;
    onOpenChange: (open: boolean) => void;
}) {
    const [handleCHPs, setHandleCHPs] = useState<{
        data: any[];
        isEdit: boolean;
        open: boolean;
        dialogData: any;
    }>({
        data: [],
        isEdit: false,
        open: false,
        dialogData: {},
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
            banks: [] as any[],
        },
    });

    const {
        formState: { errors },
    } = form;

    const onSubmit = (data: any) => {
        const formDataWithBanks = { ...data, banks: handleCHPs.data };
        handleFormSubmit(formDataWithBanks);
    };

    const handleBank = (data: any) => {
        let updatedData: any[] = [];
        setHandleCHPs((prev) => {
            // Check if the department already exists based on ID

            const existingIndex = prev?.data?.findIndex(
                (bank) => bank.id === data.id,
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
        form.setValue('banks', updatedData);
    };

    const handleDelete = (accountNumber: string) => {
        setHandleCHPs((prev) => ({
            ...prev,
            data: prev.data.filter(
                (bank) => bank.accountNumber !== accountNumber,
            ), // Remove bank with matching accountNumber
            open: false,
            dialogData: {},
        }));
    };

    const handleDialogData = (data: any) => {
        setHandleCHPs({
            ...handleCHPs,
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
        <>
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
                                        error={error}
                                        placeholder="Enter Name"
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
                                        {...field}
                                        error={error}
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
                        defaultValue={false}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-[#344054]">
                                    Is supervisor?
                                </FormLabel>
                                <FormControl>
                                    <RadioGroup
                                        value={field.value ? 'yes' : 'no'}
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
                                            <label
                                                htmlFor="yes"
                                                className="text-sm font-medium"
                                            >
                                                Yes
                                            </label>
                                        </div>

                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem
                                                value="no"
                                                id="no"
                                            />
                                            <label
                                                htmlFor="no"
                                                className="text-sm font-medium"
                                            >
                                                No
                                            </label>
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
                                    setHandleCHPs({
                                        ...handleCHPs,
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
                            data={handleCHPs.data || []}
                            loading={false}
                        />
                        {errors?.banks && (
                            <FormMessage>{errors.banks.message}</FormMessage>
                        )}
                    </section>

                    <div className="mt-4 flex justify-between">
                        <Button
                            variant={'outline'}
                            type="button"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>

                        <Button type="submit">Submit</Button>
                    </div>
                </form>
            </Form>

            <AddBankDialog
                open={handleCHPs.open ?? false}
                setOpen={(value: boolean) =>
                    setHandleCHPs((prev: any) => ({
                        ...prev,
                        open: value,
                    }))
                }
                handleBank={handleBank}
                dialogData={handleCHPs?.dialogData ?? {}}
                edit={handleCHPs.isEdit}
                handleDelete={handleDelete}
            />
        </>
    );
}

export default CommunityHealthPartnerForm;
