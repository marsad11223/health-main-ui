import Banks from './common/banks/banks';
import Contacts from './common/contacts/contacts';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, UseFormReturn } from 'react-hook-form';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useEffect } from 'react';

const formSchema = z.object({
    administratorFirstName: z
        .string()
        .min(1, 'Administrator First Name is required'),
    administratorLastName: z
        .string()
        .min(1, 'Administrator Last Name is required'),
    administratorIdNo: z.string().min(1, 'Administrator ID No. is required'),
    administratorPhoneNumber: z
        .string()
        .min(1, 'Administrator Phone Number is required'),
    administratorEmail: z
        .string()
        .email('Invalid email address')
        .min(1, 'Administrator Email is required'),
});

export type AddFacilityStep3FormValues = z.infer<typeof formSchema>;

type Props = {
    // eslint-disable-next-line no-unused-vars
    getHookForm: (form: UseFormReturn<AddFacilityStep3FormValues>) => void;
};

export function AddFacilityStep3({ getHookForm }: Props) {
    // 1. Define your form.
    const form = useForm<AddFacilityStep3FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            administratorFirstName: '',
            administratorLastName: '',
            administratorIdNo: '',
            administratorPhoneNumber: '',
            administratorEmail: '',
        },
    });

    useEffect(() => {
        // Pass the form instance to the parent component.
        getHookForm(form);
    }, [form, getHookForm]);

    // 2. Define a submit handler.
    function onSubmit(values: AddFacilityStep3FormValues) {
        // Do something with the form values.
        // ✅ This will be type-safe and validated.
        console.log(values);
    }

    return (
        <div className="space-y-4">
            <div className="rounded-lg border border-gray-200 bg-white p-6">
                <h3 className="text-lg font-semibold text-gray-900">
                    Administration Contact Information*
                </h3>
                <p className="mb-4 text-sm text-gray-400">
                    Please provide additional facility&apos;s details below
                </p>

                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="grid grid-cols-1 gap-4 md:grid-cols-2"
                    >
                        {Object.keys(form.formState.defaultValues ?? {}).map(
                            (key) => {
                                return (
                                    <FormField
                                        key={key}
                                        control={form.control}
                                        name={
                                            key as keyof z.infer<
                                                typeof formSchema
                                            >
                                        }
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    {key
                                                        .replace(
                                                            /([A-Z])/g,
                                                            ' $1',
                                                        )
                                                        .replace(/^./, (str) =>
                                                            str.toUpperCase(),
                                                        )}
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder={`Enter ${key}`}
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                );
                            },
                        )}
                    </form>
                </Form>
            </div>

            <Contacts form="" errors="" />
            <Banks />
        </div>
    );
}
