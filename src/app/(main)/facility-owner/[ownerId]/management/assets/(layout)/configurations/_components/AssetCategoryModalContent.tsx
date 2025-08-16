'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';

import {
    useGetAssetCategoriesQuery,
    useCreateAssetCategoryMutation,
    useUpdateAssetCategoryMutation,
} from '@/store/api-slices/facility-owner/assetCategories-api';

import {
    Dialog,
    DialogContent,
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
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import Loader from '@/components/ui/loader';
import { EmptyState } from '@/components/common/empty-state';

import { Plus } from 'lucide-react';
import { File } from '@/assets/svgs';
import AssetCategoryModalTable, {
    AssetCategory,
} from './AssetCategoryModalTable';
import { Switch } from '@/components/ui/switch';

const PAGE_LIMIT = 5;

const formSchema = z.object({
    name: z.string().min(1, 'Category name is required'),
    code: z.string().min(1, 'Category code is required'),
    description: z.string().min(1, 'Category description is required'),
    isGlobal: z.boolean().default(true), // New field
});

type FormData = z.infer<typeof formSchema>;

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    isLoading?: boolean;
    mode: 'add' | 'edit' | 'view';
};

export default function AssetCategoryModalContent({
    open,
    onOpenChange,
    isLoading = false,
    mode,
}: Props) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const pageParam = searchParams.get('page');
    const urlId = searchParams.get('id');

    const [currentPage, setCurrentPage] = useState(1);
    const [localMode, setLocalMode] = useState<'add' | 'edit' | 'view'>(
        mode ?? 'add',
    );
    const [initialData, setInitialData] = useState<Partial<FormData>>({});
    const [editId, setEditId] = useState<string | null>(null);

    const [createCategory, { isLoading: isCreating }] =
        useCreateAssetCategoryMutation();
    const [updateCategory, { isLoading: isUpdating }] =
        useUpdateAssetCategoryMutation();

    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            code: '',
            description: '',
            isGlobal: true,
        },
    });

    const { data, isLoading: isFetching } = useGetAssetCategoriesQuery({
        page: currentPage,
        limit: PAGE_LIMIT,
        filters: {},
    });

    useEffect(() => {
        const newPage = searchParams.get('page');
        setCurrentPage(newPage ? Number(newPage) : 1);
    }, [pageParam, searchParams]);

    useEffect(() => {
        const params = new URLSearchParams(searchParams.toString());
        if (open) {
            params.set('modal', 'asset-category');
        } else {
            params.delete('modal');
            params.delete('page');
            params.delete('id');
            router.replace(`${pathname}?${params.toString()}`);
            // reset form
            form.reset({
                name: '',
                code: '',
                description: '',
            });
        }
    }, [open]);

    useEffect(() => {
        const shouldLoadFromUrl =
            open && urlId && !initialData.name && data?.data;
        if (shouldLoadFromUrl) {
            const item =
                data &&
                data.success &&
                data.data &&
                data.data.length > 0 &&
                data?.data.find((item) => item.id === urlId);
            if (item) {
                setInitialData({
                    name: item.name,
                    code: item.code,
                    description: item.description,
                });
                setEditId(item.id);
                setLocalMode(mode);
                form.reset({
                    name: item.name,
                    code: item.code,
                    description: item.description,
                });
            }
        }
    }, [open, urlId, data, mode]);

    const handleSave = async (formData: FormData) => {
        if (localMode === 'view') return;
        try {
            if (localMode === 'edit' && editId) {
                await updateCategory({ ...formData, id: editId }).unwrap();
                toast.success('Asset category updated successfully!');
            } else {
                await createCategory(formData).unwrap();
                toast.success('Asset category created successfully!');
            }
            setInitialData({});
            setEditId(null);
            setLocalMode('add');
            onOpenChange(false);
        } catch (error: any) {
            toast.error(
                localMode === 'edit'
                    ? 'Failed to update asset category.'
                    : 'Failed to create asset category.',
            );
            console.error('Error saving:', error);
        }
    };

    const handleEdit = (id: string) => {
        const item = data?.data?.find((item) => item.id === id);
        if (!item) return;
        const params = new URLSearchParams(searchParams.toString());
        params.set('id', id);
        router.replace(`${pathname}?${params.toString()}`);

        setEditId(id);
        setInitialData({
            name: item.name,
            code: item.code,
            description: item.description,
        });
        setLocalMode('edit');
        form.reset({
            name: item.name,
            code: item.code,
            description: item.description,
        });
        onOpenChange(true);
    };

    const handleView = (id: string) => {
        const item = data?.data?.find((item) => item.id === id);
        if (!item) return;
        const params = new URLSearchParams(searchParams.toString());
        params.set('id', id);
        router.replace(`${pathname}?${params.toString()}`);

        setInitialData({
            name: item.name,
            code: item.code,
            description: item.description,
        });
        setLocalMode('view');
        form.reset({
            name: item.name,
            code: item.code,
            description: item.description,
        });
        onOpenChange(true);
    };

    return (
        <Dialog
            open={open}
            onOpenChange={(o) => {
                onOpenChange(o);
                if (!o) {
                    setInitialData({});
                    setEditId(null);
                    setLocalMode(mode);
                }
            }}
        >
            <DialogContent className="max-w-4xl" showCloseIcon>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSave)}>
                        <DialogHeader>
                            <DialogTitle className="text-xl font-semibold">
                                {localMode === 'edit'
                                    ? 'Edit Asset Category'
                                    : localMode === 'view'
                                      ? 'View Asset Category'
                                      : 'Add New Asset Category'}
                            </DialogTitle>
                        </DialogHeader>

                        <div className="mt-4 grid grid-cols-2 gap-4 rounded-md border p-4">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Category Name</FormLabel>
                                        <FormControl>
                                            <Input
                                                disabled={localMode === 'view'}
                                                placeholder="e.g. Medical Equipment"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="code"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Category Code</FormLabel>
                                        <FormControl>
                                            <Input
                                                disabled={localMode === 'view'}
                                                placeholder="e.g. EQUIP-001"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem className="col-span-2">
                                        <FormLabel>
                                            Category Description
                                        </FormLabel>
                                        <FormControl>
                                            <Textarea
                                                disabled={localMode === 'view'}
                                                rows={2}
                                                placeholder="General category for all medical equipment"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="mt-6">
                            <p className="mb-2 text-base font-semibold text-gray-700">
                                Existing Categories
                            </p>
                            <section>
                                <Loader visible={isLoading || isFetching} />
                                {!isLoading &&
                                    !isFetching &&
                                    (!data || data.data?.length === 0) && (
                                        <EmptyState
                                            title="No Asset Category Found"
                                            description="Click on “+ Add ” to input new categories"
                                            icon={<File className="size-40" />}
                                            button={
                                                <Button>
                                                    <Plus strokeWidth={2.5} />
                                                    <span>Add</span>
                                                </Button>
                                            }
                                        />
                                    )}
                                {data &&
                                    data.success &&
                                    data.data &&
                                    data.data.length > 0 && (
                                        <AssetCategoryModalTable
                                            data={data.data as AssetCategory[]}
                                            onEdit={handleEdit}
                                            onView={handleView}
                                            pagination={{
                                                page: data.currentPage,
                                                pageSize: PAGE_LIMIT,
                                                totalCount: data.totalItems,
                                            }}
                                            mode={
                                                mode === 'view'
                                                    ? 'view'
                                                    : 'edit'
                                            }
                                        />
                                    )}
                            </section>
                        </div>

                        {(localMode === 'add' || localMode === 'edit') && (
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
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        )}

                        {localMode !== 'view' && (
                            <DialogFooter>
                                <div className="mt-6 flex w-full justify-between">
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
                                            isLoading ||
                                            isCreating ||
                                            isUpdating
                                        }
                                    >
                                        {(isLoading ||
                                            isCreating ||
                                            isUpdating) && <Loader visible />}
                                        {localMode === 'edit'
                                            ? 'Save'
                                            : 'Submit'}
                                    </Button>
                                </div>
                            </DialogFooter>
                        )}
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
