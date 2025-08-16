'use client';
import { StatusBadge } from '@/components/common/status-badge';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function PreAuthInsuranceSidebar() {
    const router = useRouter();

    return (
        <>
            <div className="flex items-center space-x-3">
                <button onClick={() => router.back()}>
                    <ArrowLeft className="size-4" />
                </button>
                <div className="size-10 rounded-full border"></div>
                <div className="flex flex-col gap-1">
                    <span className="text-left text-[16px] font-semibold leading-[20px]">
                        John Doe
                    </span>
                    <span className="text-left text-[14px] font-normal leading-[20px] text-[#475467]">
                        LN-ABC-123
                    </span>
                </div>
            </div>
            <hr className="my-6" />
            <div className="pl-5">
                <span className="font-semibold text-[#344054]">Status</span>
                <StatusBadge className="mt-1.5">Active</StatusBadge>
            </div>
            <hr className="my-6" />
            <div className="space-y-8">
                <div className="pl-5">
                    <span className="font-semibold text-[#344054]">
                        Scheme Category
                    </span>
                    <ul className="mt-1 list-inside list-disc text-sm">
                        <li>
                            <span className="font-semibold">Code Name:</span>
                        </li>
                        <li>
                            <span className="font-semibold">Code Name:</span>
                        </li>
                    </ul>
                </div>
                <div className="pl-5">
                    <span className="font-semibold text-[#344054]">
                        Beneficiary
                    </span>
                    <ul className="mt-1 list-inside list-disc text-sm">
                        <li>
                            <span className="font-semibold">Code Name:</span>
                        </li>
                        <li>
                            <span className="font-semibold">Code Name:</span>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
}
