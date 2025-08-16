'use client';

import { useEffect } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';

import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';
import * as z from 'zod';
import { toast } from 'sonner';

import { useGetAssetCategoriesQuery } from '@/store/api-slices/facility-owner/assetCategories-api';
import { AssetCategory } from '@/types/types';
import {
    useCreateRequisitionTypeMutation,
    useGetSingleRequisitionTypeQuery,
    useUpdateRequisitionTypeMutation,
} from '@/store/api-slices/facility-owner/asset-requisition-type-api';

const requisitionTypeSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    description: z.string().min(1, 'Description is required'),
    assetCategory: z.string().min(1, 'Description is required'),
    workflow: z
        .array(
            z.object({
                stepName: z.string().min(1, 'Step name is required'),
                role: z.string().min(1, 'Role is required'),
            }),
        )
        .min(1, 'At least one workflow step is required'),
    isGlobal: z.boolean(),
});

type RequisitionTypeFormData = z.infer<typeof requisitionTypeSchema>;

type Props = {
    isLoading?: boolean;
    mode: 'add' | 'edit' | 'view';
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

const roles = [
    'Facility Admin',
    'Sub-County Admin',
    'County Admin',
    'DHA Admin',
    'Pharmacist',
    'Procurement Officer',
    'Surgical Technician',
    'Hospital Admin',
    'IT Officer',
    'IT Admin',
    'Facility Manager',
    'District Engineer',
    'Ambulance Officer',
    'Medical Supervisor',
    'Lab Technician',
    'Lab Manager',
    'Maintenance Officer',
    'Engineer',
    'Electrician',
    'Admin Officer',
    'Waste Management Officer',
    'Environmental Officer',
];

export default function RequisitionTypeModalContent({
    isLoading = false,
    mode,
    open,
    onOpenChange,
}: Props) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const editId = searchParams.get('id');

    const form = useForm<RequisitionTypeFormData>({
        resolver: zodResolver(requisitionTypeSchema),
        defaultValues: {
            name: '',
            description: '',
            assetCategory: '',
            workflow: [{ stepName: '', role: '' }],
            isGlobal: false,
        },
    });

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: 'workflow',
    });

    const { data: categoryData } = useGetAssetCategoriesQuery({
        page: 1,
        limit: 100,
        filters: {},
    });

    const [createRequisitionType, { isLoading: isCreating }] =
        useCreateRequisitionTypeMutation();
    const [updateRequisitionType, { isLoading: isUpdating }] =
        useUpdateRequisitionTypeMutation();

    const { data: editData, isFetching: _isEditFetching } =
        useGetSingleRequisitionTypeQuery(editId!, {
            skip: !open || mode !== 'edit' || !editId,
        });

    const handleSubmit = async (values: RequisitionTypeFormData) => {
        try {
            if (mode === 'edit' && editId) {
                await updateRequisitionType({ id: editId, ...values }).unwrap();
                toast.success('Requisition Type updated successfully!');
            } else {
                await createRequisitionType(values).unwrap();
                toast.success('Requisition Type created successfully!');
            }

            onOpenChange(false);
        } catch (err) {
            toast.error('Error while saving requisition type.');
            console.error(err);
        }
    };

    useEffect(() => {
        const params = new URLSearchParams(searchParams.toString());
        if (!open) {
            params.delete('modal');
            params.delete('page');
            params.delete('id');
            router.replace(`${pathname}?${params.toString()}`);
            form.reset({
                name: '',
                description: '',
                assetCategory: '',
                workflow: [{ stepName: '', role: '' }],
                isGlobal: false,
            });
        }
    }, [form, open]);

    useEffect(() => {
        if (editData?.data && mode === 'edit' && open) {
            console.log(
                editData.data.assetCategory,
                'editData.data.assetCategory',
            );
            form.reset({
                name: editData.data.name || '',
                description: editData.data.description || '',
                assetCategory: editData.data.assetCategory || '',
                workflow: editData.data.workflow?.length
                    ? editData.data.workflow
                    : [{ stepName: '', role: '' }],
                isGlobal: editData.data.isGlobal || false,
            });
        }
    }, [editData, form, mode, open]);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-4xl" showCloseIcon>
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(handleSubmit)}
                        className="space-y-6"
                    >
                        {/* Dialog Title */}
                        <div className="space-y-4 rounded-md border p-4">
                            <DialogHeader>
                                <DialogTitle>Requisition Type</DialogTitle>
                                <DialogDescription>
                                    Kindly input the requisition type details
                                    below.
                                </DialogDescription>
                            </DialogHeader>

                            {/* Name */}
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Requisition Type Name
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                disabled={mode === 'view'}
                                                placeholder="e.g., Device Requisition"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Category */}
                            <FormField
                                control={form.control}
                                name="assetCategory"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Link to Existing Asset Categories
                                        </FormLabel>
                                        <FormControl>
                                            <Select
                                                disabled={mode === 'view'}
                                                onValueChange={field.onChange}
                                                value={field.value}
                                            >
                                                <SelectTrigger className="w-full">
                                                    <SelectValue placeholder="Select category" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {categoryData?.data?.map(
                                                        (
                                                            cat: AssetCategory,
                                                        ) => (
                                                            <SelectItem
                                                                key={cat.id}
                                                                value={cat.name}
                                                            >
                                                                {cat.name}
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

                            {/* Description */}
                            <FormField
                                control={form.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Description</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                {...field}
                                                rows={2}
                                                disabled={mode === 'view'}
                                                placeholder="e.g., Requisition process for new medical equipment for facilities"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        {/* Workflow Steps */}
                        <FormField
                            control={form.control}
                            name="workflow"
                            render={() => (
                                <FormItem>
                                    <div className="space-y-3 rounded-md border p-4">
                                        <h3 className="text-base font-medium text-gray-900">
                                            Approval Workflow
                                        </h3>
                                        <p className="text-sm text-muted-foreground">
                                            Kindly define the approval workflow
                                            below.
                                        </p>

                                        {fields.map((field, index) => (
                                            <div
                                                key={field.id}
                                                className="grid grid-cols-12 items-center gap-2"
                                            >
                                                <FormField
                                                    control={form.control}
                                                    name={`workflow.${index}.stepName`}
                                                    render={({ field }) => (
                                                        <FormItem className="col-span-5">
                                                            <FormControl>
                                                                <Input
                                                                    {...field}
                                                                    placeholder="e.g., Facility Submission"
                                                                    disabled={
                                                                        mode ===
                                                                        'view'
                                                                    }
                                                                />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name={`workflow.${index}.role`}
                                                    render={({ field }) => (
                                                        <FormItem className="col-span-5">
                                                            <Select
                                                                disabled={
                                                                    mode ===
                                                                    'view'
                                                                }
                                                                value={
                                                                    field.value
                                                                }
                                                                onValueChange={
                                                                    field.onChange
                                                                }
                                                            >
                                                                <FormControl>
                                                                    <SelectTrigger>
                                                                        <SelectValue placeholder="Select role" />
                                                                    </SelectTrigger>
                                                                </FormControl>
                                                                <SelectContent>
                                                                    {roles.map(
                                                                        (
                                                                            role,
                                                                        ) => (
                                                                            <SelectItem
                                                                                key={
                                                                                    role
                                                                                }
                                                                                value={
                                                                                    role
                                                                                }
                                                                            >
                                                                                {
                                                                                    role
                                                                                }
                                                                            </SelectItem>
                                                                        ),
                                                                    )}
                                                                </SelectContent>
                                                            </Select>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                                {mode !== 'view' && (
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="sm"
                                                        className="col-span-2 border-red-500 text-red-500 hover:bg-red-50"
                                                        onClick={() =>
                                                            remove(index)
                                                        }
                                                    >
                                                        Delete
                                                    </Button>
                                                )}
                                            </div>
                                        ))}

                                        {mode !== 'view' && (
                                            <Button
                                                type="button"
                                                variant="outline"
                                                className="border border-primary text-primary hover:bg-primary/5"
                                                onClick={() =>
                                                    append({
                                                        stepName: '',
                                                        role: '',
                                                    })
                                                }
                                            >
                                                Add Workflow Step
                                            </Button>
                                        )}
                                    </div>
                                </FormItem>
                            )}
                        />

                        {/* Global Switch */}
                        {(mode === 'add' || mode === 'edit') && (
                            <FormField
                                control={form.control}
                                name="isGlobal"
                                render={({ field }) => (
                                    <FormItem className="col-span-2 mt-4">
                                        <div className="flex items-center space-x-4">
                                            <FormControl>
                                                <Switch
                                                    checked={field.value}
                                                    onCheckedChange={
                                                        field.onChange
                                                    }
                                                />
                                            </FormControl>
                                            <div>
                                                <FormLabel className="text-sm font-medium">
                                                    {field.value
                                                        ? 'Global'
                                                        : 'Local'}
                                                </FormLabel>
                                                <p className="text-xs text-muted-foreground">
                                                    {field.value
                                                        ? 'Visible to all facilities within your scope.'
                                                        : 'Restricted access for your use only.'}
                                                </p>
                                            </div>
                                        </div>
                                    </FormItem>
                                )}
                            />
                        )}

                        {/* Actions */}
                        {mode !== 'view' && (
                            <div className="mt-6 flex justify-between">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => onOpenChange(false)}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={
                                        isLoading || isCreating || isUpdating
                                    }
                                >
                                    {isCreating || isUpdating
                                        ? 'Saving...'
                                        : 'Submit'}
                                </Button>
                            </div>
                        )}
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
