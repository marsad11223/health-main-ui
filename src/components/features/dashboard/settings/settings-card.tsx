import Link from 'next/link';
import React, { JSX } from 'react';

type Props = {
    title: string;
    description: string;
    viewHref?: string;
    icon: JSX.Element;
};

export default function SettingsCard({
    title,
    description,
    viewHref,
    icon,
}: Props) {
    return (
        <Link
            href={viewHref || ''}
            className="flex h-[125px] cursor-pointer flex-col justify-start rounded-xl border border-[#EAECF0] bg-white p-6 shadow-custom-sm duration-200"
        >
            <div className="flex items-center justify-between">
                <h2 className="inline-flex flex-row gap-3 text-[14px] font-semibold text-[#101828] md:text-[16px]">
                    {icon} {title}
                </h2>
            </div>
            <div>
                <p className="mt-4 text-[12px] font-normal text-[#475467] sm:text-[14px]">
                    {description}
                </p>
            </div>
        </Link>
    );
}
