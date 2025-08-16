import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import FormInputComponent from '@/components/ui/form-input-component';
import { SubmitHandler, useForm } from 'react-hook-form';
import { BankAccountSchema, bankAccountSchema } from '@/lib/constants/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import {
    useGetAccountDetailsQuery,
    useUpdateAccountsMutation,
    useCreateAccountMutation,
} from '@/store/api-slices/facility/accounts-api';
import Loader from '@/components/ui/loader';
import { toast } from 'sonner';
import React, { useState } from 'react';
import { Plus } from 'lucide-react';

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
interface CardProps {
    accountNumber?: string;
    size?: any;
    variant?: any;
    icon?: any;
    title?: string;
}

export default function AddAccountModal({
    accountNumber = '',
    size = 'sm',
    variant = 'default',
    icon = <Plus />,
    title = '',
}: CardProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const {
        data: accountDetails,
        isLoading: isLoadingDetails,
        isFetching,
    } = useGetAccountDetailsQuery({
        accountNumber: accountNumber,
    });
    const [createAccount, { isLoading }] = useCreateAccountMutation();

    const [updateAccount, { isLoading: isUpdatingAccount }] =
        useUpdateAccountsMutation();
    const form = useForm<BankAccountSchema>({
        resolver: zodResolver(bankAccountSchema),
        defaultValues: {
            paymentMethod: '',
            bankName: '',
            branchName: '',
            accountName: '',
            accountNumber: '',
        },
    });

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = form;

    console.log(errors, 'errors');

    useEffect(() => {
        if (accountNumber && accountDetails?.data) {
            const data = accountDetails.data;
            Object.keys(data).forEach((key: any) => {
                if (data[key] !== undefined) {
                    setValue(key, data[key]);
                }
            });
        }
    }, [accountNumber, accountDetails, setValue]);
    const submit: SubmitHandler<BankAccountSchema> = async (data) => {
        console.log('data:', data);

        try {
            if (accountNumber) {
                const updateResponse = await updateAccount({
                    Account: { ...data },
                });
                if (!('error' in updateResponse)) {
                    toast.success('Account details updated successfully');
                }
            } else {
                const result: any = await createAccount({
                    Account: { ...data },
                });
                if (result.data.success) {
                    toast.success('Account added successfully!');
                }
            }
        } catch (error) {
            console.log('error:', error);
        } finally {
            setIsModalOpen(false);
        }
    };

    return (
        <>
            <Button
                size={size}
                variant={variant}
                className="px-5 text-[12px]"
                onClick={() => setIsModalOpen(true)}
            >
                {icon ? icon : null}
                {title && <span>{title}</span>}
            </Button>
            <Dialog
                open={isModalOpen}
                onOpenChange={() => setIsModalOpen(false)}
            >
                <DialogContent className="max-w-lg" showCloseIcon={false}>
                    <DialogHeader>
                        <DialogTitle className="text-center" />
                    </DialogHeader>
                    <form
                        className="w-auto rounded-xl bg-white"
                        onSubmit={handleSubmit(submit)}
                    >
                        {!accountNumber && (
                            <Image
                                src="/management/payment-card.svg"
                                alt={'payment card'}
                                className="w-full rounded-lg object-cover object-center"
                                width={432}
                                height={254}
                            />
                        )}
                        <Loader
                            variant={'bounce'}
                            visible={
                                isLoadingDetails ||
                                isFetching ||
                                isUpdatingAccount ||
                                isLoading
                            }
                        />

                        <div className="flex flex-col py-4">
                            <span className="text-[18px] font-semibold text-[#101828]">
                                {accountNumber ? 'Edit' : 'Add'} Account
                            </span>
                            <span className="text-[14px] font-normal text-[#475467] opacity-70">
                                Update your Mobile Money details.
                            </span>
                        </div>
                        <div>
                            <p className="mb-2 text-[14px] font-normal text-[#344054]">
                                Payment method
                            </p>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        className="w-full border border-[#D0D5DD]"
                                        variant={'outline'}
                                    >
                                        <div className="flex w-full flex-row items-center justify-between">
                                            <span className="text-[#667085]">
                                                Bank Account
                                            </span>
                                            <ChevronDown strokeWidth={2} />
                                        </div>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-96">
                                    <DropdownMenuItem className="focus:bg-inherit focus:text-black">
                                        <div className="w-full">
                                            Bank Account
                                        </div>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="focus:bg-inherit focus:text-black">
                                        <div className="w-full">Cash</div>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                        <div className="my-4 flex flex-row space-x-4">
                            <div className="w-full">
                                <FormInputComponent
                                    labelClasses="text-[14px] text-[#344054]"
                                    id="bankName"
                                    label="Bank Name"
                                    placeholder="Bank Name"
                                    type={'text'}
                                    error={errors.bankName?.message}
                                    {...register('bankName')}
                                />
                            </div>
                        </div>
                        <div className="my-4 flex flex-row space-x-4">
                            <div className="w-full">
                                <FormInputComponent
                                    labelClasses="text-[14px] text-[#344054]"
                                    id="branchName"
                                    label="Branch Name"
                                    placeholder="Branch Name"
                                    type={'text'}
                                    error={errors.branchName?.message}
                                    {...register('branchName')}
                                />
                            </div>
                        </div>
                        <div className="my-4 flex flex-row space-x-4">
                            <div className="w-full">
                                <FormInputComponent
                                    labelClasses="text-[14px] text-[#344054]"
                                    id="accountName"
                                    label="Account Name"
                                    placeholder="Account Name"
                                    type={'text'}
                                    error={errors.accountName?.message}
                                    {...register('accountName')}
                                />
                            </div>
                        </div>
                        <div className="my-4 flex flex-row space-x-4">
                            <div className="w-full">
                                <FormInputComponent
                                    labelClasses="text-[14px] text-[#344054]"
                                    id="accountNumber"
                                    label="Account Number"
                                    placeholder="1234 1234 1234 1234"
                                    type={'number'}
                                    error={errors.accountNumber?.message}
                                    {...register('accountNumber')}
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
                                Add
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
