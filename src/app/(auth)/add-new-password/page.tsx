'use client';
import React, { Suspense, useEffect } from 'react';
import Image from 'next/image';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useResetPasswordMutation } from '@/store/api-slices/auth/auth-slice';
import Loader from '@/components/ui/loader';
import { useSearchParams } from 'next/navigation';
import { toast } from 'sonner';

const formSchema = z.object({
    password: z
        .string()
        .min(8, { message: 'Password must be 8 characters long.' }),
});

type FormValues = z.infer<typeof formSchema>;

export default function Page() {
    return (
        <Suspense>
            <Component />
        </Suspense>
    );
}

function Component() {
    const searchParams = useSearchParams();
    const [resetPasswordMutation, { isLoading, isSuccess }] =
        useResetPasswordMutation();

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: { password: '' },
    });

    function onSubmit(values: FormValues) {
        const token = searchParams.get('token');
        if (token) {
            resetPasswordMutation({ new_password: values.password, token });
        } else {
            toast.error('Token not found in URL');
        }
    }

    useEffect(() => {
        if (isSuccess) {
            toast.success('Password reset successful. You can now login.');
            form.reset();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSuccess]);

    return (
        <div className="h-screen bg-white px-5 py-8">
            <div className="grid h-full grid-cols-2 gap-8">
                <div className="flex items-center justify-center rounded-xl bg-[#F8F8FF]">
                    <div className="flex h-full w-full items-center justify-center">
                        <div className="m-2 border-transparent">
                            <div>
                                <Image
                                    src="/auth/login/logo.svg"
                                    alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                                    width={316}
                                    height={42}
                                    className="object-fit mx-auto my-8 min-w-[100px] md:m-8"
                                />
                            </div>
                            <p className="text-center text-[22px] font-medium tracking-wide text-[#101828] sm:text-[30px]">
                                Reset Your Password
                            </p>
                            <p className="mb-8 mt-6 text-center text-[12px] font-normal text-[#667085] sm:mt-auto sm:text-[16px]">
                                Please enter new password below.
                            </p>
                            <Form {...form}>
                                <form
                                    onSubmit={form.handleSubmit(onSubmit)}
                                    className="space-y-6"
                                >
                                    <FormField
                                        control={form.control}
                                        name="password"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    New Password
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="*********"
                                                        className="bg-white"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <Button type="submit" className="w-full">
                                        {isLoading ? (
                                            <Loader
                                                size="small"
                                                visible
                                                color="white"
                                                text="Loading..."
                                            />
                                        ) : (
                                            'Reset Password'
                                        )}
                                    </Button>
                                </form>
                            </Form>
                        </div>
                    </div>
                </div>
                <div className="hidden overflow-hidden rounded-xl lg:block">
                    <Image
                        src="/auth/login/login.svg"
                        alt={'login image'}
                        className="h-full w-full rounded-xl object-cover"
                        width={696}
                        height={812}
                        priority
                    />
                </div>
            </div>
        </div>
    );
}
