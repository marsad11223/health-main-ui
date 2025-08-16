import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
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
import { CadresForm, cadresformSchema } from '@/lib/constants/schema';
import { useCreateCadresMutation } from '@/store/api-slices/moh/overview-api';
import { toast } from 'sonner';

export default function CadreForm({
    onOpenChange,
}: {
    onOpenChange: (open: boolean) => void;
}) {
    const form = useForm({
        resolver: zodResolver(cadresformSchema),
        defaultValues: {
            cadreName: '',
            qualifications: '',
            licensing: '',
        },
    });

    const [createCadres, { isLoading }] = useCreateCadresMutation();

    const onSubmit = async (data: CadresForm) => {
        const res = await createCadres(data);

        if (res?.data?.success) {
            toast.success('Cadre created successfully');
            onOpenChange(false);
            form.reset();
        } else {
            toast.error('Failed to create Cadre');
        }
    };

    return (
        <>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-4"
                >
                    <FormField
                        control={form.control}
                        name="cadreName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Cadre Name*</FormLabel>
                                <FormControl>
                                    <Input placeholder="Add Cadre" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="qualifications"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Add Qualifications*</FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder="Add Qualifications"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="licensing"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Licensing</FormLabel>
                                <FormControl>
                                    <Select
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Add License" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="license1">
                                                License 1
                                            </SelectItem>
                                            <SelectItem value="license2">
                                                License 2
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="flex justify-end">
                        <div>
                            <Button
                                disabled={isLoading}
                                type="submit"
                                className="w-full"
                            >
                                Confirm
                            </Button>
                        </div>
                    </div>
                </form>
            </Form>
        </>
    );
}
