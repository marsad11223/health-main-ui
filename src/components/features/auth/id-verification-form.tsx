'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { zodResolver } from '@hookform/resolvers/zod';
import { SubmitHandler, useForm, Controller } from 'react-hook-form';
import {
    IdVarificationSchema,
    idVarificationSchema,
} from '@/lib/constants/schema';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import React, { useState } from 'react';
import { InvalidIdIcon } from '@/assets/svgs';
import { ROUTES } from '@/lib/constants/routes';
import { useRouter } from 'next/navigation';
import { setRegistrationInfo } from '@/store/api-slices/auth/registeration-slice';
import { useVerifyIdMutation } from '@/store/api-slices/facility-owner/registor/registor-api';
import { LoaderIcon } from 'lucide-react';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { useDispatch } from 'react-redux';

export default function IdVerificationForm() {
    const router = useRouter();
    const dispatch = useDispatch();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [verifyId, { isLoading }] = useVerifyIdMutation();

    const form = useForm<IdVarificationSchema>({
        resolver: zodResolver(idVarificationSchema),
        defaultValues: { identification_number: '', identification_type: '' },
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = form;

    const submit: SubmitHandler<IdVarificationSchema> = async (data) => {
        const res = await verifyId({
            identification_type: data.identification_type,
            identification_number: data.identification_number,
            mode: 'sms', // fix - TODO: or email
        });

        if (res?.data?.status === 'success') {
            toast.success('User verified!');

            dispatch(
                setRegistrationInfo({
                    email: res?.data?.data?.email || '',
                    phone: res?.data?.data?.phone || '',
                    identification_type: data?.identification_type || '',
                    identification_number: data?.identification_number || '',
                }),
            );

            router.push(ROUTES.authentication.registrationVerification);
        } else {
            setIsModalOpen(true);
            toast.error(res?.data?.message || 'User not found!');
        }
    };

    return (
        <div className="flex h-full w-full items-center justify-center">
            <div className="m-2 border-transparent">
                <Image
                    src="/auth/login/logo.svg"
                    alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                    width={316}
                    height={42}
                    className="object-fit mx-auto my-8 min-w-[100px] md:m-8"
                />
                <p className="text-center text-[22px] font-medium tracking-wide text-[#101828] sm:text-[30px]">
                    Verify Your Identity to
                    <br /> Proceed
                </p>
                <p className="mb-8 mt-6 text-center text-[12px] font-normal text-[#667085] sm:mt-auto sm:text-[16px]">
                    Please enter your credentials below.
                </p>

                <form
                    onSubmit={handleSubmit(submit)}
                    className="max-w-[360px] space-y-6"
                >
                    <div>
                        <label className="mb-0 py-0 text-sm font-semibold text-[#344054]">
                            ID Type
                        </label>
                        <Controller
                            control={form.control}
                            name="identification_type"
                            render={({ field }) => (
                                <Select
                                    onValueChange={field.onChange}
                                    value={field.value}
                                >
                                    <SelectTrigger className="mt-2 w-full bg-white">
                                        <SelectValue placeholder="Select ID Type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {[
                                            'Alien ID',
                                            'Passport',
                                            'National ID',
                                        ].map((item) => (
                                            <SelectItem key={item} value={item}>
                                                {item}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}
                        />
                        {errors.identification_type && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.identification_type.message}
                            </p>
                        )}
                    </div>
                    <div>
                        <Input
                            id="identification_number"
                            label="ID"
                            placeholder="Enter your ID number"
                            type="text"
                            className="bg-white"
                            {...register('identification_number')}
                        />
                        {errors.identification_number && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.identification_number.message}
                            </p>
                        )}
                    </div>

                    <Button
                        disabled={isLoading}
                        type="submit"
                        variant={'submit'}
                        className="w-full"
                    >
                        {isLoading ? (
                            <LoaderIcon className="size-5 animate-spin" />
                        ) : (
                            'Verify'
                        )}
                    </Button>
                </form>
            </div>
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent showCloseIcon>
                    <DialogHeader>
                        <DialogTitle className="sr-only" />
                        <div className="mx-auto my-auto flex h-auto flex-col items-center justify-center bg-white py-6">
                            <InvalidIdIcon />
                            <div className="m-2 border-transparent px-5">
                                <p className="mb-5 text-center text-[22px] font-medium tracking-wide text-[#101828] sm:text-[30px]">
                                    User not Found!
                                </p>
                                <p className="mb-8 mt-6 text-center text-[12px] font-normal text-[#667085] sm:mt-auto sm:text-[16px]">
                                    Sorry! user not found in the registry.
                                    Please register on Afyangu to update your
                                    information. Make sure your phone number and
                                    email are filled in.
                                </p>
                                <p className="mb-3 mt-4 text-center text-[12px] font-normal text-[#667085] sm:mt-auto sm:text-[16px]">
                                    Click the button below to register.
                                </p>
                            </div>
                            <Button
                                variant={'submit'}
                                className="mx-auto w-2/4"
                                onClick={() => alert('Add register link here')}
                            >
                                Register on Afyangu
                            </Button>
                        </div>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
        </div>
    );
}
