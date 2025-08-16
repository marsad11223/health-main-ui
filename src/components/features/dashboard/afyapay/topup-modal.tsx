import { Button } from '@/components/ui/button';
import FormInputComponent from '@/components/ui/form-input-component';
import { SubmitHandler, useForm } from 'react-hook-form';
import { AfyaPayTopupSchema, afyaPayTopupSchema } from '@/lib/constants/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dispatch, SetStateAction } from 'react';
import { useAddTopupMutation } from '@/store/api-slices/facility/afyapay-api';
import Loader from '@/components/ui/loader';
import { toast } from 'sonner';
import { FormField } from '@/components/ui/form';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import React from 'react';

interface CardProps {
    isModalOpen: boolean;
    setIsModalOpen: Dispatch<SetStateAction<boolean>>;
}

export default function TopupModal({ isModalOpen, setIsModalOpen }: CardProps) {
    const [addTopup, { isLoading }] = useAddTopupMutation();

    const form = useForm<AfyaPayTopupSchema>({
        resolver: zodResolver(afyaPayTopupSchema),
        defaultValues: {
            bankAccount: '',
            amount: '',
        },
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = form;

    const submit: SubmitHandler<AfyaPayTopupSchema> = async (data) => {
        console.log('data:', data);

        try {
            const result: any = await addTopup({
                topup: { ...data },
            });
            if (result.data.success) {
                toast.success('Topup added successfully!');
            }
        } catch (error) {
            console.log('error:', error);
        } finally {
            setIsModalOpen(false);
        }
    };

    return (
        <Dialog open={isModalOpen} onOpenChange={() => setIsModalOpen(false)}>
            <DialogContent className="max-w-lg" showCloseIcon={false}>
                <DialogHeader>
                    <DialogTitle className="text-center" />
                </DialogHeader>
                <form
                    className="mx-1 w-auto rounded-xl bg-white"
                    onSubmit={handleSubmit(submit)}
                >
                    <Loader variant={'bounce'} visible={isLoading} />

                    <div className="flex flex-col py-4">
                        <span className="text-[18px] font-semibold text-[#101828]">
                            Top Up
                        </span>
                        <span className="text-[14px] font-normal text-[#475467] opacity-70">
                            Top Up Your Account
                        </span>
                    </div>
                    <div>
                        <p className="mb-2 text-[14px] font-normal text-[#344054]">
                            Select Account
                        </p>
                        <FormField
                            control={form.control}
                            name="bankAccount"
                            render={({ field }) => (
                                <Select
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                >
                                    <SelectTrigger className="h-[45px] w-full text-opacity-50">
                                        <SelectValue placeholder="Choose an option..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="light">
                                            Bank Account
                                        </SelectItem>
                                        <SelectItem value="dark">
                                            Cash
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            )}
                        />
                    </div>

                    <div className="my-4 flex flex-row">
                        <div className="w-full">
                            <FormInputComponent
                                labelClasses="text-[14px] text-[#344054]"
                                id="amount"
                                label="Enter Amount"
                                placeholder="Card Name"
                                type={'text'}
                                error={errors.amount?.message}
                                {...register('amount')}
                            />
                        </div>
                    </div>
                    <div className="mt-8 flex w-full flex-row space-x-2">
                        <Button
                            variant={'outline'}
                            onClick={(e) => {
                                e.preventDefault();
                                setIsModalOpen(false);
                            }}
                            className="w-full border border-[#4264D0] text-[#4264D0]"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant={'submit'}
                            className="w-full"
                        >
                            Request top Up
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
