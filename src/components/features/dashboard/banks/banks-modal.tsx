import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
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
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Trash2 } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { UploadCloudIcon } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { InfoIcon } from 'lucide-react';

export const departmentsSchema = z.object({
    bankName: z.string().min(1, 'Bank Name name is required'),
    branchName: z.string().min(1, 'Branch Name is required'),
    accountName: z.string().min(1, 'Account Name is required'),
    accountNumber: z.string().min(1, 'Account Number is required'),
    bankCode: z.string().min(1, 'Bank code is required'),
    branchCode: z.string().min(5, 'Branch code must be 5 digit number'),
    //bankLetter: z
    //    .instanceof(File)
    //    .refine((file) => file.size < 5_000_000, {
    //        message: 'File size must be under 5MB',
    //    })
    //    .refine(
    //        (file) =>
    //            [
    //                'image/jpeg',
    //                'image/png',
    //                'image/gif',
    //                'image/svg+xml',
    //            ].includes(file.type),
    //        {
    //            message: 'Invalid file type',
    //        },
    //    ),
});

export function BankModal({
    data,
    title,
    open,
    isEdit,
    onOpenChange,
    setDelete,
}: {
    title: string;
    data?: any;
    open: boolean;
    isEdit?: boolean;
    onOpenChange: (open: boolean) => void;
    setDelete: (open: boolean) => void;
}) {
    const [fileError, setFileError] = useState<string | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const form = useForm({
        resolver: zodResolver(departmentsSchema),
        defaultValues: {
            bankName: data?.bankName || '',
            branchName: data?.branchName || '',
            accountName: data?.accountName || '',
            accountNumber: data?.accountNumber || '',
            bankCode: data?.bankCode || '',
            branchCode: data?.branchCode || '',
            bankLetter: null,
        },
    });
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

    const onSubmit = (values: any) => {
        if (!file) {
            setFileError('Bank introduction letter is required.');
            return;
        }

        console.log('Form Submitted:', { ...values, file });

        // reset form and file
        form.reset();
        setFile(null);
        onOpenChange(false);
    };

    useEffect(() => {
        if (open) {
            form.reset({
                bankName: data?.bankName || '',
                branchName: data?.branchName || '',
                accountName: data?.accountName || '',
                accountNumber: data?.accountNumber || '',
                bankCode: data?.bankCode || '',
                branchCode: data?.branchCode || '',
            });
        }
    }, [data, open, form]);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                showCloseIcon={false}
                className="max-h-svh max-w-4xl"
            >
                <DialogHeader className="flex flex-row items-start justify-between">
                    <DialogTitle className="mb-3">{title}</DialogTitle>

                    {isEdit && (
                        <button onClick={() => setDelete(true)}>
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
                        <div className="mx-2 mb-5 space-y-4">
                            {/* Department Name Field */}
                            <div className="flex w-full flex-row justify-between gap-4">
                                <FormField
                                    control={form.control}
                                    name="bankName"
                                    render={({ field }) => (
                                        <FormItem className="w-full">
                                            <FormLabel className="text-gray-700 dark:text-gray-300">
                                                Bank Name
                                            </FormLabel>
                                            <Select
                                                onValueChange={field.onChange}
                                                defaultValue={field.value}
                                            >
                                                <SelectTrigger className="bg-basewhite shadow-shadow-xs w-full border-[#cfd4dc]">
                                                    <SelectValue
                                                        placeholder="Select your bank."
                                                        className="font-text-md-regular text-gray-500"
                                                    />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="ABC">
                                                        ABC
                                                    </SelectItem>
                                                    <SelectItem value="DEF">
                                                        DEF
                                                    </SelectItem>
                                                    <SelectItem value="GHI">
                                                        GHI
                                                    </SelectItem>
                                                </SelectContent>
                                            </Select>

                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                {/* Branch Name Field */}
                                <FormField
                                    control={form.control}
                                    name="branchName"
                                    render={({ field }) => (
                                        <FormItem className="w-full">
                                            <FormLabel className="text-gray-700 dark:text-gray-300">
                                                Branch Name
                                            </FormLabel>
                                            <Select
                                                onValueChange={field.onChange}
                                                defaultValue={field.value}
                                            >
                                                <SelectTrigger className="bg-basewhite shadow-shadow-xs w-full border-[#cfd4dc]">
                                                    <SelectValue
                                                        placeholder="Select your branch"
                                                        className="font-text-md-regular text-gray-500"
                                                    />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="ABC">
                                                        ABC
                                                    </SelectItem>
                                                    <SelectItem value="DEF">
                                                        DEF
                                                    </SelectItem>
                                                    <SelectItem value="GHI">
                                                        GHI
                                                    </SelectItem>
                                                </SelectContent>
                                            </Select>

                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="flex w-full flex-row justify-between gap-4">
                                <FormField
                                    control={form.control}
                                    name="accountName"
                                    render={({ field }) => (
                                        <FormItem className="w-full">
                                            <FormLabel className="text-gray-700 dark:text-gray-300">
                                                Account Name
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter your registered facility name as per the bank"
                                                    {...field}
                                                />
                                            </FormControl>

                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="accountNumber"
                                    render={({ field }) => (
                                        <FormItem className="w-full">
                                            <FormLabel className="text-gray-700 dark:text-gray-300">
                                                Account Number
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter your 12-16 digit unique account no"
                                                    {...field}
                                                />
                                            </FormControl>

                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="flex w-full flex-row justify-between gap-4">
                                <FormField
                                    control={form.control}
                                    name="bankCode"
                                    render={({ field }) => (
                                        <FormItem className="w-full">
                                            <FormLabel className="text-gray-700 dark:text-gray-300">
                                                Bank Code
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter your numeric code identifying the bank"
                                                    {...field}
                                                />
                                            </FormControl>

                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="branchCode"
                                    render={({ field }) => (
                                        <FormItem className="w-full">
                                            <FormLabel className="text-gray-700 dark:text-gray-300">
                                                Branch Code
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter your 5-digit unique code identifying the branch"
                                                    {...field}
                                                />
                                            </FormControl>

                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>
                        <div className="mb-3 rounded-lg bg-[#F9FAFB] px-2 py-3">
                            <span className="text-lg font-semibold text-[#344054]">
                                Bank Introduction letter
                            </span>
                        </div>
                        <p className="text-sm font-normal text-[#344054]">
                            Please upload an introduction letter from your bank
                            below.
                        </p>
                        <div className="mt-3 flex w-full max-w-[948px] flex-col items-start gap-4">
                            <div
                                onClick={() => inputRef.current?.click()}
                                onDrop={handleDrop}
                                onDragOver={handleDragOver}
                                className="w-full cursor-pointer"
                            >
                                <Card className="bg-basewhite w-full border border-[#eaecf0]">
                                    <CardContent className="flex flex-col items-center gap-3 p-6">
                                        <div className="bg-basewhite shadow-shadow-xs relative flex h-10 w-10 items-center justify-center rounded-lg border border-solid border-[#eaecf0]">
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
                                                SVG, PNG, JPG or GIF (max.
                                                800x400px)
                                            </p>

                                            {file && (
                                                <p className="mt-2 text-sm text-green-600">
                                                    Uploaded: {file.name}
                                                </p>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>

                                <FormField
                                    control={form.control}
                                    name="bankLetter"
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
                            <p className="text-sm text-red-600">{fileError}</p>
                        )}
                        <Alert className="mt-4 flex w-full items-center gap-2.5 rounded-[10px] border border-solid border-[#fac414] bg-[#fdf7e2] px-3 py-3">
                            <div className="flex-shrink-0">
                                <div className="bg-yellow-25 relative flex h-14 w-14 items-center justify-center rounded-[28px]">
                                    <InfoIcon className="h-7 w-7 text-[#fac414]" />
                                </div>
                            </div>

                            <AlertDescription className="text-sm leading-7 text-[#344053]">
                                <span className="font-semibold">
                                    Error – Please confirm the account name.
                                </span>{' '}
                                It does not match the provided details.
                            </AlertDescription>
                        </Alert>
                        <Separator />
                        {/* Add Button */}
                        <div className="flex items-center justify-between">
                            <Button
                                variant={'outline'}
                                type="button"
                                size={'lg'}
                                onClick={() => {
                                    onOpenChange(false);
                                    form.reset();
                                    setFile(null); // Reset file
                                    setFileError(null); // Clear file error
                                }}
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
        </Dialog>
    );
}
