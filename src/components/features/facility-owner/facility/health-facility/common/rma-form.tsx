'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { rmaSchema, RMASchema } from '@/lib/constants/schema';
import { Textarea } from '@/components/ui/textarea';

import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';

import { toast } from 'sonner';
import { useCreateNewFacilityMutation } from '@/store/api-slices/facility-owner/health/facility-api';
import { useRef, useState } from 'react';
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { UploadCloudIcon } from 'lucide-react';

export default function FacilitiesAddForm({
    onOpenChange,
    id,
}: {
    onOpenChange: (open: boolean) => void;
    id: string;
}) {
    // Define form state (useForm is in the parent)

    const [createNewFacility, { isLoading }] = useCreateNewFacilityMutation();

    const form = useForm<RMASchema>({
        resolver: zodResolver(rmaSchema),
        defaultValues: {
            serialNumber: id ? id : '',
            equipmentName: id ? 'Ultrasound Machine' : '',
            equipmentModel: id ? 'UMX-9000' : '',
            equipmentBrand: id ? 'SonoTech' : '',
            applicantName: id ? 'Dr. Sarah Khan' : '',
            dateofPurchase: id ? '2023-06-15' : '',
            assetPurchasePrice: id ? '150000' : '',
            manufacturer: id ? 'SonoTech Ltd.' : '',
            equipmentPurpose: id ? 'Diagnostic Imaging' : '',
            dateFaultDetected: id ? '2025-06-01' : '',
            priority: id ? 'High' : '',
            expectedSLA: id ? '48 hours' : '',
            nextBusinessDay: id ? '2025-06-02' : '',
            operations: id ? 'Radiology Department' : '',
            fault: id ? 'Display malfunction' : '',
            evidence: null,
        },
    });

    const [fileError, setFileError] = useState<string | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0] || null;
        setFile(selectedFile);
        if (selectedFile) setFileError(null); // clear error if valid
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const droppedFile = e.dataTransfer.files[0];
            setFile(droppedFile);
            if (droppedFile) setFileError(null); // clear error if valid
        }
    };
    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    const onSubmit = async (data: RMASchema) => {
        console.log('Form Data:', data);
        if (!file) {
            setFileError('File is required.');
            return;
        }

        console.log('Form Submitted:', { ...data, file });

        // reset form and file
        form.reset();
        setFile(null);
        const res = await createNewFacility(data as any); // will use correct type with apis

        if (res?.data?.success) {
            toast.success('RMA created successfully');
            onOpenChange(false);
        } else {
            toast.error('RMA creation failed');
        }
    };
    return (
        <>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-4"
                >
                    {/* Location Fields */}
                    <div className="rounded-lg border border-gray-200 bg-white p-4">
                        <div className="mb-3 flex items-center justify-between">
                            <div>
                                <h2 className="mb-1 text-base font-semibold">
                                    Additional Facility Details*
                                </h2>
                                <p className="text-xs font-medium text-gray-500">
                                    Please provide additional facility’s details
                                    below{' '}
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {/* Shared Fields */}
                            <FormField
                                control={form.control}
                                name="serialNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-800">
                                            Serial Number
                                        </FormLabel>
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
                                name="equipmentName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-800">
                                            Equipment Name
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter Equipment Name"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="equipmentModel"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-800">
                                            Equipment Model
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter Equipment Model"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="equipmentBrand"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-800">
                                            Equipment Brand/Make
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter Equipment Brand/Make"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="applicantName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-800">
                                            Applicant Name
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter Applicant Name"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="dateofPurchase"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-800">
                                            Date of Purchase
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                type="date"
                                                placeholder="Enter Date of Purchase"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="assetPurchasePrice"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-800">
                                            Asset Purchase Price
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="EnterAsset Purchase Price"
                                                {...field}
                                            />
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
                                        <FormLabel className="text-gray-800">
                                            Manufacturer
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter Manufacturer"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="equipmentPurpose"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-gray-800">
                                            Equipment Purpose
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter Equipment Purpose"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>

                    <div>
                        <h2 className="text-sm font-semibold text-gray-500">
                            Administration Contact Information*
                        </h2>
                        <div className="rounded-lg border border-gray-200 p-4">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <FormField
                                    control={form.control}
                                    name="dateFaultDetected"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-gray-800">
                                                Date Fault Detected
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="text"
                                                    placeholder="Enter Date Fault Detected"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="priority"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-gray-800">
                                                Priority Level
                                            </FormLabel>
                                            <FormControl>
                                                <Select
                                                    onValueChange={
                                                        field.onChange
                                                    }
                                                    value={field.value}
                                                    defaultValue={field.value}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select Priority Level" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {/* Replace with your Priority Level options */}
                                                        <SelectItem value="high">
                                                            High
                                                        </SelectItem>
                                                        <SelectItem value="low">
                                                            Low
                                                        </SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="my-3 w-full space-y-5">
                                <FormField
                                    control={form.control}
                                    name="expectedSLA"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-gray-800">
                                                Expected SLA
                                            </FormLabel>
                                            <FormControl>
                                                <Select
                                                    onValueChange={
                                                        field.onChange
                                                    }
                                                    value={field.value}
                                                    defaultValue={field.value}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select Expected SLA" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {/* Replace with your Expected SLA options */}
                                                        <SelectItem value="4">
                                                            4 Hours
                                                        </SelectItem>
                                                        <SelectItem value="8">
                                                            8 Hours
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
                                    name="nextBusinessDay"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-gray-800">
                                                Next Business Day (NBD)
                                            </FormLabel>
                                            <FormControl>
                                                <Select
                                                    onValueChange={
                                                        field.onChange
                                                    }
                                                    value={field.value}
                                                    defaultValue={field.value}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select Next Business Day (NBD)" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {/* Replace with your Next Business Day (NBD) options */}
                                                        <SelectItem value="7">
                                                            7 Days
                                                        </SelectItem>
                                                        <SelectItem value="30">
                                                            30 Days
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
                                    name="fault"
                                    render={({ field }) => (
                                        <FormItem className="col-span-2">
                                            <FormLabel>
                                                Nature of the fault
                                            </FormLabel>
                                            <FormControl>
                                                <Textarea
                                                    {...field}
                                                    rows={5}
                                                    placeholder="Describe the issue in detail (e.g., intermittent power failure, error code E123)"
                                                />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="operations"
                                    render={({ field }) => (
                                        <FormItem className="col-span-2">
                                            <FormLabel>
                                                Impact On Operations
                                            </FormLabel>
                                            <FormControl>
                                                <Textarea
                                                    {...field}
                                                    rows={5}
                                                    placeholder="Describe the impact (e.g., delayed patient scans, risk to patient safety)"
                                                />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />

                                <div className="mb-1">
                                    <span className="text-lg font-semibold text-[#344054]">
                                        Upload Supporting Evidence
                                    </span>
                                </div>
                                <p className="text-sm font-normal text-[#344054]">
                                    Please upload any supporting evidence
                                </p>
                                <div className="mt-1 flex w-full flex-col items-start gap-4">
                                    <div
                                        onClick={() =>
                                            inputRef.current?.click()
                                        }
                                        onDrop={handleDrop}
                                        onDragOver={handleDragOver}
                                        className="w-full cursor-pointer"
                                    >
                                        <Card className="bg-basewhite w-full border border-[#eaecf0]">
                                            <CardContent className="flex flex-col items-center gap-3 p-6">
                                                <div className="bg-basewhite shadow-shadow-xs flex h-10 w-10 items-center justify-center rounded-lg border border-solid border-[#eaecf0]">
                                                    <UploadCloudIcon className="h-5 w-5 text-gray-600" />
                                                </div>

                                                <div className="flex w-full flex-col items-center gap-1">
                                                    <div className="flex w-full items-center justify-center gap-1">
                                                        <span className="font-text-sm-semibold text-[14px] font-semibold leading-[20px] text-[#0270bd]">
                                                            Click to upload
                                                        </span>
                                                        <span className="font-text-sm-regular text-[14px] leading-[20px] text-gray-600">
                                                            or drag and drop
                                                        </span>
                                                    </div>

                                                    <p className="font-text-xs-regular w-full text-center text-[12px] leading-[18px] text-gray-600">
                                                        SVG, PNG, JPG or GIF
                                                        (max. 800x400px)
                                                    </p>

                                                    {file && (
                                                        <p className="mt-2 text-sm text-green-600">
                                                            Uploaded:{' '}
                                                            {file.name}
                                                        </p>
                                                    )}
                                                </div>
                                            </CardContent>
                                        </Card>

                                        <FormField
                                            control={form.control}
                                            name="evidence"
                                            render={() => (
                                                <input
                                                    type="file"
                                                    ref={inputRef}
                                                    onChange={handleFileSelect}
                                                    className="hidden"
                                                    accept="image/png, image/jpeg, image/gif, image/svg+xml"
                                                />
                                            )}
                                        />
                                    </div>
                                </div>
                                {fileError && (
                                    <p className="text-sm text-red-600">
                                        {fileError}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between space-x-2">
                        <Button
                            type="button"
                            variant={'outline'}
                            className="border-primary text-primary"
                            size={'lg'}
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>

                        <Button type="submit" size={'lg'} disabled={isLoading}>
                            Save
                        </Button>
                    </div>
                </form>
            </Form>
        </>
    );
}
