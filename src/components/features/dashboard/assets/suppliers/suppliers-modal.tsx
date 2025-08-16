'use client';

import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import RepresentativesTable from './representatives-table';
import PaymentDetailsTable from './payment-details-table';
import DocumentUpload from './document-upload';
import { useState, useEffect } from 'react';
import { PaymentDetailsModal } from './payment-details-modal';
import { RepresentativesModal } from './representatives-modal';
import {
    useCreateSupplierMutation,
    useUpdateSupplierMutation,
} from '@/store/api-slices/facility-owner/assets/suppliers/suppliers-api';
import {
    SupplierDetails,
    SupplierPaymentDetail,
    SupplierRepresentative,
} from '@/types/types';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';

const CATEGORIES = ['Imaging', 'Diagnostics', 'Surgical', 'Monitoring', 'Lab'];

const COUNTIES = [
    'Nairobi',
    'Mombasa',
    'Kisumu',
    'Nakuru',
    'Eldoret',
    'Thika',
    'Nyeri',
    'Kakamega',
    'Kisii',
    'Meru',
];

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    data?: SupplierDetails;
    isEdit?: boolean;
};

const representativeSchema = z.object({
    id: z.string(),
    name: z.string().min(1, 'Representative name is required'),
    position: z.string().min(1, 'Position is required'),
    phoneNumber: z.string().min(1, 'Phone number is required'),
    emailAddress: z
        .string()
        .email('Invalid email address')
        .min(1, 'Email address is required'),
    isPrimary: z.boolean().default(false),
});

const paymentDetailSchema = z.object({
    id: z.string(),
    bankName: z.string().min(1, 'Bank name is required'),
    accountNumber: z.string().min(1, 'Account number is required'),
    branch: z.string().min(1, 'Branch is required'),
    swiftCode: z.string().optional(),
});

const supplierFormSchema = z.object({
    name: z.string().min(1, 'Supplier name is required'),
    category: z.string().min(1, 'Category is required'),
    registration: z.string().min(1, 'Registration number is required'),
    kra: z.string().min(1, 'KRA PIN is required'),
    county: z.string().min(1, 'County is required'),
    location: z.string().min(1, 'Location is required'),
    phoneNumber: z.string().min(1, 'Phone number is required'),
    emailAddress: z
        .string()
        .email('Invalid email address')
        .min(1, 'Email address is required'),
    postalAddress: z.string().min(1, 'Postal address is required'),
    representatives: z
        .array(representativeSchema)
        .min(1, 'At least one representative is required'),
    paymentDetails: z
        .array(paymentDetailSchema)
        .min(1, 'At least one payment detail is required'),
});

type SupplierFormValues = z.infer<typeof supplierFormSchema>;

export function SuppliersModal({ open, onOpenChange, data, isEdit }: Props) {
    const [createSupplier] = useCreateSupplierMutation();
    const [updateSupplier] = useUpdateSupplierMutation();
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [showRepresentativeModal, setShowRepresentativeModal] =
        useState(false);
    const [selectedPayment, setSelectedPayment] =
        useState<SupplierPaymentDetail | null>(null);
    const [selectedRepresentative, setSelectedRepresentative] =
        useState<SupplierRepresentative | null>(null);

    const form = useForm<SupplierFormValues>({
        resolver: zodResolver(supplierFormSchema),
        defaultValues: {
            name: '',
            category: '',
            registration: '',
            kra: '',
            county: '',
            location: '',
            phoneNumber: '',
            emailAddress: '',
            postalAddress: '',
            representatives: [],
            paymentDetails: [],
        },
    });

    const {
        formState: { errors },
        setValue,
        watch,
    } = form;

    // Watch representatives and payment details arrays
    const formRepresentatives = watch('representatives');
    const formPaymentDetails = watch('paymentDetails');

    useEffect(() => {
        if (data) {
            form.reset({
                name: data.name || '',
                category: data.category || '',
                registration: data.registration || '',
                kra: data.kra || '',
                county: data.county || '',
                location: data.location || '',
                phoneNumber: data.phoneNumber || '',
                emailAddress: data.emailAddress || '',
                postalAddress: data.postalAddress || '',
                representatives: data.representatives || [],
                paymentDetails: data.paymentDetails || [],
            });
        }
    }, [data, form]);

    const handlePaymentSubmit = (data: SupplierPaymentDetail) => {
        const paymentData: SupplierPaymentDetail = {
            id: data.id || Date.now().toString(),
            bankName: data.bankName,
            accountNumber: data.accountNumber,
            branch: data.branch,
            swiftCode: data.swiftCode,
        };

        if (selectedPayment) {
            const updatedPayments = formPaymentDetails.map((item) =>
                item.id === selectedPayment.id ? paymentData : item,
            );
            setValue('paymentDetails', updatedPayments, {
                shouldValidate: true,
            });
        } else {
            setValue('paymentDetails', [...formPaymentDetails, paymentData], {
                shouldValidate: true,
            });
        }
        setSelectedPayment(null);
    };

    const handleRepresentativeSubmit = (data: SupplierRepresentative) => {
        const representativeData: SupplierRepresentative = {
            id: data.id || Date.now().toString(),
            name: data.name,
            position: data.position,
            phoneNumber: data.phoneNumber,
            emailAddress: data.emailAddress,
            isPrimary: data.isPrimary || false,
        };

        if (selectedRepresentative) {
            const updatedRepresentatives = formRepresentatives.map((item) =>
                item.id === selectedRepresentative.id
                    ? representativeData
                    : item,
            );
            setValue('representatives', updatedRepresentatives, {
                shouldValidate: true,
            });
        } else {
            setValue(
                'representatives',
                [...formRepresentatives, representativeData],
                { shouldValidate: true },
            );
        }
        setSelectedRepresentative(null);
    };

    const handleDocumentUpload = (files: File[]) => {
        // Handle document upload
        console.log('Uploading files:', files);
    };

    const onSubmit = async (values: SupplierFormValues) => {
        try {
            const submitData: SupplierDetails = {
                id: data?.id || Date.now().toString(),
                ...values,
                status: 'Active',
                documents: [],
                createdAt: data?.createdAt || new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                representatives: values.representatives.map((rep) => ({
                    ...rep,
                    id: rep.id || Date.now().toString(),
                    isPrimary: rep.isPrimary || false,
                })),
                paymentDetails: values.paymentDetails.map((payment) => ({
                    ...payment,
                    id: payment.id || Date.now().toString(),
                })),
            };

            if (isEdit && data?.id) {
                await updateSupplier(submitData).unwrap();
                toast.success('Supplier updated successfully');
            } else {
                await createSupplier(submitData).unwrap();
                toast.success('Supplier created successfully');
            }

            onOpenChange(false);
        } catch (error) {
            toast.error('Failed to save supplier');
            console.error('Error saving supplier:', error);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-5xl">
                <DialogHeader>
                    <DialogTitle>
                        {isEdit ? 'Edit Supplier' : 'Add New Supplier'}
                    </DialogTitle>
                </DialogHeader>

                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-4"
                    >
                        {/* Supplier Details Section */}
                        <div className="rounded-lg border p-4">
                            <div className="mb-4">
                                <h3 className="text-lg font-semibold">
                                    Supplier Details*
                                </h3>
                                <p className="text-sm text-gray-500">
                                    Please provide supplier&apos;s details below
                                </p>
                            </div>

                            <div className="grid gap-4">
                                {/* Row 1 */}
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="name"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Supplier Name
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter supplier name"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="category"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Category</FormLabel>
                                                <Select
                                                    onValueChange={
                                                        field.onChange
                                                    }
                                                    defaultValue={field.value}
                                                >
                                                    <FormControl>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Select category" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {CATEGORIES.map(
                                                            (category) => (
                                                                <SelectItem
                                                                    key={
                                                                        category
                                                                    }
                                                                    value={
                                                                        category
                                                                    }
                                                                >
                                                                    {category}
                                                                </SelectItem>
                                                            ),
                                                        )}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                {/* Row 2 */}
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="registration"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Registration Number
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter registration number"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="kra"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>KRA PIN</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter KRA PIN"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                {/* Row 3 */}
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="county"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>County</FormLabel>
                                                <Select
                                                    onValueChange={
                                                        field.onChange
                                                    }
                                                    defaultValue={field.value}
                                                >
                                                    <FormControl>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Select county" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {COUNTIES.map(
                                                            (county) => (
                                                                <SelectItem
                                                                    key={county}
                                                                    value={
                                                                        county
                                                                    }
                                                                >
                                                                    {county}
                                                                </SelectItem>
                                                            ),
                                                        )}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="location"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Location</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter location"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Contact Information Section */}
                        <div className="rounded-lg border p-4">
                            <h3 className="mb-4 text-lg font-semibold">
                                Contact Information
                            </h3>
                            <div className="grid gap-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="phoneNumber"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Phone Number
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter phone number"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="emailAddress"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Email Address
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter email address"
                                                        type="email"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                <FormField
                                    control={form.control}
                                    name="postalAddress"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Postal Address
                                            </FormLabel>
                                            <FormControl>
                                                <Textarea
                                                    placeholder="Enter postal address"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>

                        {/* Representatives Section */}
                        <div className="rounded-lg border p-4">
                            <RepresentativesTable
                                data={formRepresentatives}
                                onAdd={() => {
                                    setSelectedRepresentative(null);
                                    setShowRepresentativeModal(true);
                                }}
                                onEdit={(data) => {
                                    setSelectedRepresentative(data);
                                    setShowRepresentativeModal(true);
                                }}
                            />
                            {errors.representatives &&
                                formRepresentatives.length === 0 && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.representatives.message}
                                    </p>
                                )}
                        </div>

                        {/* Payment Details Section */}
                        <div className="rounded-lg border p-4">
                            <PaymentDetailsTable
                                data={formPaymentDetails}
                                onAdd={() => {
                                    setSelectedPayment(null);
                                    setShowPaymentModal(true);
                                }}
                                onEdit={(data) => {
                                    setSelectedPayment(data);
                                    setShowPaymentModal(true);
                                }}
                            />
                            {errors.paymentDetails &&
                                formPaymentDetails.length === 0 && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.paymentDetails.message}
                                    </p>
                                )}
                        </div>

                        {/* Document Upload Section */}
                        <div className="rounded-lg border p-4">
                            <DocumentUpload onUpload={handleDocumentUpload} />
                        </div>

                        <div className="flex justify-between gap-3">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => onOpenChange(false)}
                            >
                                Cancel
                            </Button>
                            <Button type="submit">Save</Button>
                        </div>
                    </form>
                </Form>
            </DialogContent>

            <PaymentDetailsModal
                open={showPaymentModal}
                onOpenChange={setShowPaymentModal}
                data={selectedPayment}
                isEdit={!!selectedPayment}
                onSubmit={handlePaymentSubmit}
            />

            <RepresentativesModal
                open={showRepresentativeModal}
                onOpenChange={setShowRepresentativeModal}
                data={selectedRepresentative}
                isEdit={!!selectedRepresentative}
                onSubmit={handleRepresentativeSubmit}
            />
        </Dialog>
    );
}
