'use client';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Pencil } from 'lucide-react';
import { ProfileDialog } from './(components)/profile-dialog';
import { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { SubmitHandler, useForm, Controller } from 'react-hook-form';
import {
    OrganizationProfileSchema,
    organizationProfileSchema,
} from '@/lib/constants/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { ROUTES } from '@/lib/constants/routes';
import { useRouter } from 'next/navigation';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';

export default function Page() {
    const router = useRouter();
    const [dialogOpen, setDialogOpen] = useState<boolean>(false);
    const form = useForm<OrganizationProfileSchema>({
        resolver: zodResolver(organizationProfileSchema),
        defaultValues: {
            organizationName: '',
            headOffice: '',
            address: '',
            passwordLink: false,
            emailConfirmation: false,
        },
    });

    const { handleSubmit } = form;

    const submit: SubmitHandler<OrganizationProfileSchema> = async (data) => {
        console.log('🚀~ data:', data);
        router.push(ROUTES.facility.dashboard('1').home);
    };
    return (
        <div className="container pt-4 md:pt-10">
            <div>
                <h1 className="text-2xl font-bold">
                    Organization Profile Overview
                </h1>
                <p className="font-semibold text-gray-500">
                    You can update your organizational bio details here
                </p>
            </div>

            <Form {...form}>
                <form
                    className="mx-auto mt-20 max-w-5xl"
                    onSubmit={handleSubmit(submit)}
                >
                    <div className="mt-2 rounded-xl border bg-white p-6">
                        <div className="flex items-center gap-8">
                            <div className="relative size-24 rounded-full border-2 border-gray-800 bg-white shadow">
                                <button className="absolute bottom-0 right-0 rounded-full bg-gray-800 p-1.5 text-white">
                                    <Pencil className="size-3"></Pencil>
                                </button>
                            </div>
                            <FormField
                                control={form.control}
                                name="organizationName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Organization Name</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="XYZ Hospital"
                                                className="bg-white"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <div className="mt-8">
                            <Label>Organizational Details</Label>
                            <div className="grid grid-cols-2 gap-x-8 gap-y-4 rounded-xl border p-6">
                                <FormField
                                    control={form.control}
                                    name="organizationName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>
                                                Organization Name
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="XYZ Hospital"
                                                    className="bg-white"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="headOffice"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Head Office</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Kenya"
                                                    className="bg-white"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="address"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Address</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="1234, Nairobi"
                                                    className="bg-white"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>
                        <div className="mt-8">
                            <Label>Facility Admin Details</Label>
                            <div className="grid grid-cols-2 gap-x-8 gap-y-4 rounded-xl border p-6">
                                <FormField
                                    control={form.control}
                                    name="facilityAdminName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Full Name</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="John Doe"
                                                    className="bg-white"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="facilityAdminDesignation"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Designation</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="CEO"
                                                    className="bg-white"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="facilityAdminPhoneNumber"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Phone Number</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="254 712 345 678"
                                                    className="bg-white"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="facilityAdminEmailAddress"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email Address</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="john@doe.com"
                                                    className="bg-white"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>
                        <div className="mt-8">
                            <Label>
                                Point of Contact Person Details (CEO of Health)
                            </Label>
                            <div className="grid grid-cols-2 gap-x-8 gap-y-4 rounded-xl border p-6">
                                <FormField
                                    control={form.control}
                                    name="facilityAdminName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Full Name</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="John Doe"
                                                    className="bg-white"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="facilityAdminDesignation"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Designation</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="CEO"
                                                    className="bg-white"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="facilityAdminPhoneNumber"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Phone Number</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="254 712 345 678"
                                                    className="bg-white"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="facilityAdminEmailAddress"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email Address</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="john@doe.com"
                                                    className="bg-white"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>
                        <div className="flex w-full flex-col md:flex-row md:pl-6">
                            <Controller
                                name="emailConfirmation"
                                control={form.control}
                                render={({ field }) => (
                                    <div className="mx-2 my-3 flex items-start md:items-center">
                                        <Checkbox
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                            aria-label="Send confirmation email"
                                            className="mr-3"
                                            name="emailConfirmation"
                                            id="confirmationEmail"
                                        />
                                        <label
                                            htmlFor="confirmationEmail"
                                            className="font-inter text-left text-sm font-medium leading-5 text-[#101828]"
                                        >
                                            A confirmation email will be sent to
                                            the provided email addresses (Point
                                            of contact/Administrator).
                                        </label>
                                    </div>
                                )}
                            />
                        </div>
                    </div>

                    <Separator className="my-6" />
                    <div className="flex justify-end gap-5">
                        <Button
                            onClick={(e) => {
                                e.preventDefault();
                                setDialogOpen(true);
                            }}
                        >
                            <Pencil />
                            <span>Edit</span>
                        </Button>
                        <Button type="submit" variant={'submit'}>
                            <span>Procced</span>
                        </Button>
                    </div>
                </form>
            </Form>

            <ProfileDialog open={dialogOpen} onOpenChange={setDialogOpen} />
        </div>
    );
}
