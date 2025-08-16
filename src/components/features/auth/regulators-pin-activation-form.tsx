import OTPInput from './opt-input';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import Loader from '@/components/ui/loader';

export default function PinActivationForm() {
    const pathname = usePathname();
    const {
        handlePinActivation,
        isActivatePinMutationLoading,
        isActivatePinMutationError,
        ActivatePinMutationError,
    } = useAuth();
    const [pinCode, setCode] = useState(null);
    //const [pinCodeConfirmCode, setConfirmCode] = useState(null);
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const data = { pin: pinCode };
        await handlePinActivation(data);
    };

    const handleOtpChange = (code: any) => {
        setCode(code);
    };

    //const handlePinCodeConfirmChange = (code: any) => {
    //    setConfirmCode(code);
    //};
    //const moveToTop = pathname.startsWith('/regulator') && action == null;
    const moveToTop = true;

    return (
        <>
            <div
                className={`items-center ${moveToTop ? 'mt-10 justify-start' : 'justify-center'} flex h-screen w-full flex-col`}
            >
                <div className="md:p-0h-full mx-auto flex w-full flex-col items-center justify-center rounded-lg bg-white px-6 md:h-[400px] md:w-[440px]">
                    <p className="text-center text-[32px] font-semibold text-primary-500">
                        Successfully Verified
                    </p>
                    <p className="mb-6 text-center text-[16px] font-normal text-[#667085]">
                        Proceed to create a 4 digit PIN for extra security.
                    </p>
                    <form id="pin-form" className="space-y-5 md:w-[380px]">
                        <div className="flex w-full justify-center space-x-2">
                            <OTPInput
                                label={
                                    pathname.startsWith('/regulators')
                                        ? 'Set New pin'
                                        : 'Create a 4 digit PIN for easy login'
                                }
                                labelClasses="text-[20px] text-center font-semibold p-5 rounded-xl bg-[#23B59C33]"
                                id="pin-code"
                                length={4}
                                required={false}
                                onChange={handleOtpChange}
                            />
                        </div>
                        {/*{pathname.startsWith('/regulators') &&
                            action === 'reset' && (
                                <div className="flex w-full justify-center space-x-2">
                                    <OTPInput
                                        label="Confirm New pin"
                                        labelClasses="text-[20px] text-center font-semibold p-5 rounded-xl bg-[#23B59C33]"
                                        id="pin-code"
                                        length={4}
                                        required={false}
                                        onChange={handlePinCodeConfirmChange}
                                    />
                                </div>
                            )}*/}
                        <div className="mt-4 w-full">
                            <Button
                                onClick={(e) => handleSubmit(e)}
                                type="submit"
                                variant={'submit'}
                                //disabled={
                                //    pathname.startsWith('/regulators') &&
                                //    action === 'reset'
                                //        ? pinCode !== pinCodeConfirmCode ||
                                //          pinCode === null
                                //        : !pinCode
                                //}
                                className="w-full"
                            >
                                {isActivatePinMutationLoading ? (
                                    <Loader visible />
                                ) : (
                                    'Proceed'
                                )}
                            </Button>
                            {isActivatePinMutationError && (
                                <p className="mt-2 text-center text-sm text-red-500">
                                    {(ActivatePinMutationError as any)?.data
                                        ?.message || 'Pin Activation failed'}
                                </p>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
