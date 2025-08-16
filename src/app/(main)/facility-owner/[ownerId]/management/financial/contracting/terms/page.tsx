'use client';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants/routes';
import { useRouter } from 'next/navigation';
import { CorrectIcon } from '@/assets/svgs';
import Image from 'next/image';

const ChecklistItem = ({
    icon,
    strongText,
    text,
}: {
    icon: React.ReactNode;
    strongText: string;
    text: string;
}) => {
    return (
        <div className="mb-4 mt-7 flex flex-row items-center justify-start gap-4">
            <span>{icon}</span>
            <p className="text-sm font-normal text-[#667085]">
                <strong>{strongText}</strong>
                {text}
            </p>
        </div>
    );
};

export default function Terms() {
    const router = useRouter();

    return (
        <>
            <div className="container pt-4 md:pt-10">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            E-contract Application
                        </h1>
                        <p className="font-medium text-gray-500 md:font-semibold">
                            Start Your E-Contract Application
                        </p>
                    </div>
                </div>
            </div>
            <div className="mx-auto mt-10 flex h-full w-full max-w-2xl flex-col items-center justify-center">
                <div className="mx-auto flex h-full w-full flex-col items-center justify-center rounded-lg bg-white px-12 py-6">
                    <div className="flex h-full w-full flex-col items-center justify-center px-6">
                        <Image
                            src="/icons/authority-logo.svg"
                            alt={process.env.NEXT_PUBLIC_APP_NAME || ''}
                            width={112}
                            height={33}
                            className="object-fit mt-5"
                        />
                        <p className="my-4 text-center text-lg font-semibold text-[#101828]">
                            Before You Begin
                        </p>

                        <p className="mb-2 text-center text-sm font-normal text-[#667085]">
                            Please ensure you have the following details ready
                            to
                        </p>
                        <p className="mb-6 text-center text-sm font-normal text-[#667085]">
                            complete your e-contracting application smoothly:
                        </p>
                    </div>
                    <div className="w-full md:w-9/12">
                        <ChecklistItem
                            icon={<CorrectIcon />}
                            strongText="OTP Verification & Applicant Details – "
                            text="Enter the One-Time Password (OTP) sent to your
                        registered phone/email. Confirm your identity as the
                        applicant."
                        ></ChecklistItem>
                        <ChecklistItem
                            icon={<CorrectIcon />}
                            strongText="Confirm Your Facility Details – "
                            text=" Verify facility name, address, MFL code, official email, and phone. Ensure all details match your facility’s official records"
                        ></ChecklistItem>
                        <ChecklistItem
                            icon={<CorrectIcon />}
                            strongText="Services & Tariffs – "
                            text="Select the services your facility offers and confirm applicable rates."
                        ></ChecklistItem>
                        <ChecklistItem
                            icon={<CorrectIcon />}
                            strongText="Banking Details – "
                            text="Bank Name, Branch, Account Number, and a signed introduction letter from your bank."
                        ></ChecklistItem>
                        <ChecklistItem
                            icon={<CorrectIcon />}
                            strongText="Contract Signing – "
                            text="As the primary signatory, be prepared to electronically sign the contract. Your witness will also need to review and co-sign the contract before submission."
                        ></ChecklistItem>
                        <Button
                            onClick={() =>
                                router.push(
                                    ROUTES.facilityOwner.dashboard('1')
                                        .management.financial.contracting
                                        .addFacility,
                                )
                            }
                            className="my-10 w-full"
                        >
                            Proceed
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}
