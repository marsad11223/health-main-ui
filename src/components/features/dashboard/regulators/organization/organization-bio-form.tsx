'use client';
import { Button } from '@/components/ui/button';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { OrgBio, orgBioSchema } from './organization-schemas';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';

import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
} from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

export function OrganizationBioForm({
    title,
    orgBio,
    handler,
    submitButtonText = 'Save',
    cancelButtonText = 'Cancel',
    onCancel,
    readOnly = false,
}: {
    title?: string;
    orgBio?: OrgBio;
    handler: SubmitHandler<Partial<OrgBio>>;
    submitButtonText?: string;
    cancelButtonText?: string;
    onCancel?: () => void;
    readOnly?: boolean;
}) {
    const form = useForm<OrgBio>({
        resolver: zodResolver(orgBioSchema),
        defaultValues: {
            city: orgBio?.city || '',
            postalAddress: orgBio?.postalAddress || '',
            postalCode: orgBio?.postalCode || '',
            streetAddress: orgBio?.streetAddress || '',

            email: orgBio?.email || '',
            phone: orgBio?.phone || '',
            website: orgBio?.website || '',

            directorName: orgBio?.directorName || '',
            directorEmail: orgBio?.directorEmail || '',
            directorPhone: orgBio?.directorPhone || '',

            registrationNumber: orgBio?.registrationNumber || '',
            kra: orgBio?.kra || '',
        },
    });

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(handler)} className="text-left">
                <Card>
                    {title && (
                        <CardHeader className="text-center font-medium">
                            {title}
                        </CardHeader>
                    )}
                    <CardContent className="space-y-4 pt-2">
                        <section className="space-y-2">
                            <h4>Physical Details</h4>
                            <div className="grid grid-cols-1 gap-4 rounded-lg border border-gray-200 p-4 sm:grid-cols-2">
                                <FormField
                                    control={form.control}
                                    name="city"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>City</FormLabel>
                                            <FormControl>
                                                <Input
                                                    {...field}
                                                    readOnly={readOnly}
                                                    placeholder="Nairobi"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="streetAddress"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Street Address
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    {...field}
                                                    readOnly={readOnly}
                                                    placeholder="Woodlands Rd, North"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="postalAddress"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Postal Address
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    {...field}
                                                    readOnly={readOnly}
                                                    placeholder="4321"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="postalCode"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Postal Code</FormLabel>
                                            <FormControl>
                                                <Input
                                                    {...field}
                                                    readOnly={readOnly}
                                                    placeholder="00100"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </section>
                        <section className="space-y-2">
                            <h4>Contact Information</h4>
                            <div className="grid grid-cols-1 gap-4 rounded-lg border border-gray-200 p-4 sm:grid-cols-2">
                                <FormField
                                    control={form.control}
                                    name="phone"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Phone</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="tel"
                                                    {...field}
                                                    readOnly={readOnly}
                                                    placeholder="+254712345678"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email Address</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="email"
                                                    {...field}
                                                    readOnly={readOnly}
                                                    placeholder="Email"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="website"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Website</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="url"
                                                    {...field}
                                                    readOnly={readOnly}
                                                    placeholder="https://"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </section>
                        <section className="space-y-2">
                            <h4>Leadership Contact Information</h4>
                            <div className="grid grid-cols-1 gap-4 rounded-lg border border-gray-200 p-4 sm:grid-cols-2">
                                <FormField
                                    control={form.control}
                                    name="directorName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Director&apos;s Name
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="text"
                                                    {...field}
                                                    readOnly={readOnly}
                                                    placeholder="Mr John Doe"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Director&apos;s Email Address
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="email"
                                                    {...field}
                                                    readOnly={readOnly}
                                                    placeholder="Email"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="directorPhone"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Director&apos;s Phone
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="tel"
                                                    {...field}
                                                    readOnly={readOnly}
                                                    placeholder="07"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </section>
                        <section className="space-y-2">
                            <h4>Legal Entity Information</h4>
                            <div className="grid grid-cols-1 gap-4 rounded-lg border border-gray-200 p-4 sm:grid-cols-2">
                                <FormField
                                    control={form.control}
                                    name="registrationNumber"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Registration Number
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="text"
                                                    {...field}
                                                    readOnly={readOnly}
                                                    placeholder="Mr John Doe"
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
                                                    type="text"
                                                    {...field}
                                                    readOnly={readOnly}
                                                    placeholder="A0100000000F"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </section>
                        <section className="space-y-2">
                            <h4 className="font-bold">Portal Admin Details</h4>
                            <div className="grid grid-cols-1 gap-4 rounded-lg border border-gray-200 p-4">
                                <p className="space-x-2">
                                    <span className="font-medium">
                                        Full Name:
                                    </span>
                                    <span className="text-sm font-light">
                                        {orgBio?.directorName}
                                    </span>
                                </p>
                                <p className="space-x-2">
                                    <span className="font-medium">
                                        Designation:
                                    </span>
                                    <span className="text-sm font-light">
                                        {orgBio?.directorDesignation}
                                    </span>
                                </p>
                                <p className="space-x-2">
                                    <span className="font-medium">
                                        Email Address:
                                    </span>
                                    <span className="text-sm font-light">
                                        {orgBio?.email}
                                    </span>
                                </p>
                                <p className="space-x-2">
                                    <span className="font-medium">
                                        Phone Number:
                                    </span>
                                    <span className="text-sm font-light">
                                        {orgBio?.directorPhone}
                                    </span>
                                </p>
                            </div>
                        </section>
                    </CardContent>
                    <CardFooter className="grid w-full border-t bg-gray-100 p-0">
                        <div className="flex h-full w-full items-center justify-between rounded-b-lg bg-white p-4">
                            {cancelButtonText && onCancel ? (
                                <Button
                                    type="button"
                                    variant={'outline'}
                                    disabled={form.formState.isSubmitting}
                                    className="min-w-24 border-primary-500 text-primary-500 hover:bg-white hover:text-primary-500"
                                    onClick={() => onCancel()}
                                >
                                    {cancelButtonText ?? 'Cancel'}
                                </Button>
                            ) : null}
                            <Button
                                type="submit"
                                disabled={form.formState.isSubmitting}
                                className="w-auto"
                            >
                                {form.formState.isSubmitting && (
                                    <Loader2 className="size-5 animate-spin" />
                                )}
                                <span>{submitButtonText ?? 'Save'}</span>
                            </Button>
                        </div>
                    </CardFooter>
                </Card>
            </form>
        </Form>
    );
}
