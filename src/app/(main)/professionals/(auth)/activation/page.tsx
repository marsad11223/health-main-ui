import React from 'react';
import Image from 'next/image';
import RegulatorActivationForm from '@/components/features/auth/activation-form';
export default function Activation() {
    return (
        <div className="flex h-screen w-full overflow-hidden bg-white px-5 py-8">
            <div className="flex h-full w-full items-center justify-center rounded-xl lg:w-1/2">
                <div className="flex h-full w-full flex-col items-center justify-center">
                    <div className="mb-20 flex w-full max-w-[530px] items-start">
                        <Image
                            src="/auth/professionals/step-1.svg"
                            alt="login image"
                            className="h-full w-full object-cover"
                            width={530}
                            height={106}
                            priority
                        />
                    </div>
                    <div className="m-2 border-transparent">
                        <div className="mx-auto flex h-auto justify-center">
                            <Image
                                src="/auth/login/logo.svg"
                                alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                                width={316}
                                height={42}
                                className="object-fit mx-auto my-8 min-w-[100px] md:m-8"
                            />
                        </div>
                        <p className="text-center text-[22px] font-medium tracking-wide text-[#101828] sm:text-[30px]">
                            Activate Your Account to Access
                            <br /> HealthPro
                        </p>
                        <p className="mb-8 mt-6 text-center text-[12px] font-normal text-[#667085] sm:mt-auto sm:text-[16px]">
                            Please enter your credentials below.
                        </p>
                        <RegulatorActivationForm />
                    </div>
                </div>
            </div>
            <div className="hidden h-full w-1/2 rounded-lg lg:block">
                <Image
                    src="/auth/professionals/professionals.svg"
                    alt="login image"
                    className="h-full w-full rounded-xl object-cover"
                    width={696}
                    height={812}
                    priority
                />
            </div>
        </div>
    );
}
