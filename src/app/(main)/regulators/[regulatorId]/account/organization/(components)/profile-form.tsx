import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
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
import { Separator } from '@/components/ui/separator';
import { Pencil } from 'lucide-react';
import {
    OrganizationProfile,
    organizationSchema,
} from '@/lib/constants/schema';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { useUpdateOrgProfileMutation } from '@/store/api-slices/regulators/org-profile-api';

export default function OrganizationForm({
    onCancel,
    defaultData,
}: {
    onCancel: () => void;
    defaultData?: OrganizationProfile;
}) {
    const [updateOrgProfile] = useUpdateOrgProfileMutation();

    const form = useForm({
        resolver: zodResolver(organizationSchema),
        defaultValues: {
            organizationName: '',
            city: '',
            streetAddress: '',
            postalAddress: '',
            postalCode: '',
            phone: '',
            email: '',
            website: '',
            directorName: '',
            directorEmail: '',
            directorNumber: '',
            registrationNumber: '',
            kraPin: '',
        },
    });

    useEffect(() => {
        if (defaultData) {
            form.reset(defaultData);
        }
    }, [defaultData, form]);

    const onSubmit = async (data: OrganizationProfile) => {
        console.log('Form submitted:', data);
        // Handle form submission logic here

        const res = await updateOrgProfile(data);
        if (res.error) {
            toast.error('Failed to update organization profile!');
            return;
        }

        toast.success('Organization profile updated successfully!');
        onCancel();
    };

    return (
        <div className="mt-4">
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-8 rounded-xl border bg-white p-6"
                >
                    <div className="flex items-center gap-8">
                        <div className="relative size-24 rounded-full border-2 border-gray-800 bg-white shadow">
                            <button
                                type="button"
                                className="absolute bottom-0 right-0 rounded-full bg-gray-800 p-1.5 text-white"
                            >
                                <Pencil className="size-3" />
                            </button>
                        </div>

                        <FormField
                            control={form.control}
                            name="organizationName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Name of Organization</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Organization Name"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <section>
                        <FormLabel>Physical Address</FormLabel>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-4 rounded-xl border p-6">
                            {[
                                'city',
                                'streetAddress',
                                'postalAddress',
                                'postalCode',
                            ].map((fieldKey) => (
                                <FormField
                                    key={fieldKey}
                                    control={form.control}
                                    name={fieldKey as keyof OrganizationProfile}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="capitalize text-black">
                                                {fieldKey.replace(
                                                    /([A-Z])/g,
                                                    ' $1',
                                                )}
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder={fieldKey}
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            ))}
                        </div>
                    </section>

                    <section>
                        <FormLabel>Contact Information</FormLabel>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-4 rounded-xl border p-6">
                            {['phone', 'email', 'website'].map((fieldKey) => (
                                <FormField
                                    key={fieldKey}
                                    control={form.control}
                                    name={fieldKey as keyof OrganizationProfile}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="capitalize text-black">
                                                {fieldKey
                                                    .charAt(0)
                                                    .toUpperCase() +
                                                    fieldKey.slice(1)}
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder={fieldKey}
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            ))}
                        </div>
                    </section>

                    <section>
                        <FormLabel>Leadership Contact Information</FormLabel>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-4 rounded-xl border p-6">
                            {[
                                'directorName',
                                'directorEmail',
                                'directorNumber',
                            ].map((fieldKey) => (
                                <FormField
                                    key={fieldKey}
                                    control={form.control}
                                    name={fieldKey as keyof OrganizationProfile}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="capitalize text-black">
                                                {fieldKey.replace(
                                                    'director',
                                                    "Director's ",
                                                )}
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder={fieldKey}
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            ))}
                        </div>
                    </section>

                    <section>
                        <FormLabel>Legal Entity Info</FormLabel>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-4 rounded-xl border p-6">
                            {['registrationNumber', 'kraPin'].map(
                                (fieldKey) => (
                                    <FormField
                                        key={fieldKey}
                                        control={form.control}
                                        name={
                                            fieldKey as keyof OrganizationProfile
                                        }
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="capitalize text-black">
                                                    {fieldKey.replace(
                                                        /([A-Z])/g,
                                                        ' $1',
                                                    )}
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder={fieldKey}
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                ),
                            )}
                        </div>
                    </section>

                    <Separator className="my-6" />
                    <div className="flex justify-between">
                        <Button
                            type="button"
                            variant={'outline'}
                            onClick={onCancel}
                        >
                            Cancel
                        </Button>

                        <Button type="submit">Save</Button>
                    </div>
                </form>
            </Form>
        </div>
    );
}
