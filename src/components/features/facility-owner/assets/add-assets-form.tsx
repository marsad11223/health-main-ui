// AddAssetForm.tsx
'use client';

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
//import { Textarea } from '@/components/ui/textarea';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAddAnAssetMutation } from '@/store/api-slices/facility-owner/assets/assets-api';
import { AddAssetSchema, AddAssetSchemaType } from '@/lib/constants/schema';
import { toast } from 'sonner';
//import { Upload } from 'lucide-react';

// Zod validation schema

export function AddFacilityOwnerAssetsForm({
    setOpenAddAsset,
}: {
    setOpenAddAsset: (openAddAsset: boolean) => void;
}) {
    //const [fileName, setFileName] = useState<string>('');

    const [addAnAsset, { isLoading }] = useAddAnAssetMutation();

    const form = useForm<AddAssetSchemaType>({
        resolver: zodResolver(AddAssetSchema),
        defaultValues: {
            assetName: '',
            serialNumber: '',
            partNumber: '',
            professional: '',
            department: '',
            servicePoint: '',
            //document: null,
        },
    });

    async function onSubmit(values: AddAssetSchemaType) {
        console.log('onSubmit ~ values:', values);
        const formData = new FormData();
        //for (const [key, value] of Object.entries(values)) {
        //    if (key === 'document' && value instanceof FileList) {
        //        formData.append('document', value[0]);
        //    } else {
        //        formData.append(key, value);
        //    }
        //} // You can POST formData to your API here

        const res = await addAnAsset(formData);
        console.log('Response from addAnAsset:', res);

        if (res.data && res.data.success) {
            toast.success('Asset added successfully!');
            setOpenAddAsset(false);
            form.reset();
            //setFileName('');
        }
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="mx-1 space-y-6"
            >
                <FormField
                    control={form.control}
                    name="assetName"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Asset Name</FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="Enter Asset Name"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="serialNumber"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Serial Number</FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="Enter Serial Number"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="partNumber"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Part Number</FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="Enter Part Number"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="servicePoint"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Assign To Service Point</FormLabel>
                            <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                            >
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Service Point to assign" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="ABC">ABC</SelectItem>
                                    <SelectItem value="DEF">DEF</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/*<FormField
                    control={form.control}
                    name="usageRights"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Usage Rights Description</FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder="Describe usage rights..."
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />*/}

                <FormField
                    control={form.control}
                    name="department"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Assign To Department</FormLabel>
                            <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                            >
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Department to assign" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="ABC">ABC</SelectItem>
                                    <SelectItem value="DEF">DEF</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="professional"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Assign To Health Professional</FormLabel>
                            <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                            >
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Health Professional to assign" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="ABC">ABC</SelectItem>
                                    <SelectItem value="DEF">DEF</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/*<FormField
                    control={form.control}
                    name="document"
                    render={({ field: { onChange, ref } }) => (
                        <FormItem>
                            <FormLabel>Upload Accompanying Document</FormLabel>
                            <FormControl>
                                <label className="relative mb-2 block rounded-md border border-dashed border-gray-300 p-4">
                                    <div className="flex flex-col items-center justify-center text-center">
                                        <Upload className="mb-2 h-10 w-10 rounded-full bg-blue-100 p-2 text-gray-500" />
                                        <p>
                                            <span className="font-semibold text-blue-600">
                                                Click to upload
                                            </span>{' '}
                                            or drag and drop
                                        </p>
                                        <p className="text-xs text-gray-400">
                                            PDF File
                                        </p>
                                    </div>
                                    <Input
                                        type="file"
                                        accept="application/pdf"
                                        className="absolute h-full w-full cursor-pointer rounded-md opacity-0"
                                        onChange={(e) => {
                                            setFileName(
                                                e.target.files?.[0]?.name || '',
                                            );
                                            onChange(e.target.files);
                                        }}
                                        ref={ref}
                                    />
                                </label>
                            </FormControl>
                            {fileName && (
                                <p className="text-sm text-gray-600">
                                    Selected: {fileName}
                                </p>
                            )}
                            <FormMessage />
                        </FormItem>
                    )}
                />*/}

                <div className="flex justify-end">
                    <Button type="submit">
                        {isLoading ? 'Saving...' : '  Save '}
                    </Button>
                </div>
            </form>
        </Form>
    );
}
