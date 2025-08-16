'use client';

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef, useState } from 'react';
import Loader from '../ui/loader';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const otpSchema = z.object({
    otp: z.array(z.string().min(1, 'Required all OTP Digits')).length(5),
});

type OtpFormValues = z.infer<typeof otpSchema>;

export function OTPVerificationModal({
    open,
    onOpenChange,
    onSuccess,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess?: () => void; // Optional callback for success
}) {
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [canResend, setCanResend] = useState(true);
    const [resendCountdown, setResendCountdown] = useState(0);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const form = useForm<OtpFormValues>({
        resolver: zodResolver(otpSchema),
        defaultValues: {
            otp: ['', '', '', '', ''],
        },
    });
    const {
        formState: { errors },
    } = form;

    useEffect(() => {
        if (!canResend) {
            const interval = setInterval(() => {
                setResendCountdown((prev) => {
                    if (prev <= 1) {
                        setCanResend(true);
                        clearInterval(interval);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);

            return () => clearInterval(interval);
        }
    }, [canResend]);

    const handleResend = () => {
        if (!canResend) return;
        // trigger resend logic here
        setCanResend(false);
        setResendCountdown(30); // 30 second
    };

    const handleOtpChange = (index: number, value: string) => {
        const digits = [...form.getValues().otp];
        digits[index] = value.slice(-1); // Only keep last digit
        form.setValue('otp', digits, { shouldValidate: true });

        // focus next field
        if (value && index < inputRefs.current.length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const onSubmit = async (data: OtpFormValues) => {
        const code = data.otp.join('');
        setIsLoading(true);
        setError('');
        try {
            // Replace with actual verification logic
            await new Promise((res) => setTimeout(res, 1500));
            if (code !== '12345') throw new Error('Invalid OTP'); // Demo logic
            toast.success('OTP verified successfully!');
            onOpenChange(false);
            onSuccess?.(); // Call success callback if provided
        } catch (_: any) {
            setError(
                'The OTP you entered is not valid. Please check and try again',
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-lg rounded-2xl">
                <DialogHeader>
                    <DialogTitle className="text-xl">
                        Add a Health Professional
                    </DialogTitle>
                </DialogHeader>
                <p className="mt-1 text-sm text-muted-foreground">
                    Please enter the OTP sent to the Facility Administrator to
                    verify before retrieving the facility information
                </p>

                <p className="my-2 mt-4 text-xs">Enter OTP</p>

                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="mx-1 space-y-4"
                    >
                        <FormField
                            name="otp"
                            render={() => (
                                <FormItem>
                                    <FormControl>
                                        <div className="flex items-center justify-start gap-2">
                                            {form
                                                .getValues()
                                                .otp.map((_, index) => (
                                                    <Input
                                                        key={index}
                                                        ref={(el) => {
                                                            inputRefs.current[
                                                                index
                                                            ] = el;
                                                        }}
                                                        maxLength={1}
                                                        className="h-12 w-12 text-center text-xl"
                                                        value={form.watch(
                                                            `otp.${index}`,
                                                        )}
                                                        onChange={(e) =>
                                                            handleOtpChange(
                                                                index,
                                                                e.target.value,
                                                            )
                                                        }
                                                        onKeyDown={(e) => {
                                                            if (
                                                                e.key ===
                                                                    'Backspace' &&
                                                                !form.watch(
                                                                    `otp.${index}`,
                                                                ) &&
                                                                index > 0
                                                            ) {
                                                                inputRefs.current[
                                                                    index - 1
                                                                ]?.focus();
                                                            }
                                                        }}
                                                    />
                                                ))}

                                            {isLoading && (
                                                <div className="pl-3">
                                                    <Loader2 className="animate-spin text-blue-600" />
                                                </div>
                                            )}
                                        </div>
                                    </FormControl>
                                    {error && (
                                        <FormMessage className="mt-2 text-sm text-red-500">
                                            {error}
                                        </FormMessage>
                                    )}
                                </FormItem>
                            )}
                        />

                        <p className="text-sm text-muted-foreground">
                            Did not get OTP?{' '}
                            <button
                                type="button"
                                className={`text-sm font-semibold ${canResend ? 'text-blue-600' : 'text-gray-400'}`}
                                disabled={!canResend}
                                onClick={handleResend}
                            >
                                Resend{' '}
                                {resendCountdown > 0 && `(${resendCountdown})`}
                            </button>
                        </p>

                        {errors.otp &&
                            Array.isArray(errors.otp) &&
                            errors.otp.length > 0 && (
                                <FormMessage className="text-sm text-red-500">
                                    {errors.otp.find((e) => e?.message)
                                        ?.message ?? 'Invalid OTP input'}
                                </FormMessage>
                            )}

                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full"
                        >
                            {isLoading ? <Loader /> : null}
                            Verify
                        </Button>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
