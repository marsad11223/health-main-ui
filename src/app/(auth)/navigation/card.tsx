'use client';

import React from 'react';
import Image from 'next/image';
import { Checkbox } from '@/components/ui/checkbox';
import CustomTooltip from '@/components/common/custom-tooltip';
import { InfoIcon } from '@/assets/svgs/index';
interface CardProps {
    title: string;
    description: string;
    imageSrc: string;
    disabled?: boolean;
    isSelected: boolean;
    onClick: () => void;
    toolTipText: string;
}

const Card: React.FC<CardProps> = ({
    title,
    description,
    imageSrc,
    disabled = false,
    isSelected,
    toolTipText,
    onClick,
}) => {
    return (
        <div
            className={`relative w-full cursor-pointer rounded-lg border-4 bg-white p-8 text-center transition-all sm:w-96 ${
                disabled
                    ? 'cursor-not-allowed opacity-50'
                    : isSelected
                      ? 'border-[#4264D0] shadow-[0px_4px_20px_0px_#0270BD]'
                      : ''
            }`}
            onClick={() => !disabled && onClick()}
        >
            <Image
                src={imageSrc}
                alt={title}
                className="object-fit h-full w-full"
                width={301}
                height={203}
            />

            <h2 className="my-10 inline-flex flex-row items-center justify-center gap-1 text-xl font-bold text-[#333333]">
                {title}{' '}
                <CustomTooltip
                    text={toolTipText}
                    className="max-w-96 bg-white px-5 text-black"
                >
                    <InfoIcon />
                </CustomTooltip>
            </h2>
            <p className="mt-2 text-sm text-[#333333] opacity-70">
                {description}
            </p>
            <div className="my-5 flex w-full justify-end">
                <div className="rounded-full bg-[#4264D040]">
                    <Checkbox
                        checked={isSelected}
                        aria-label="Select option"
                        className="m-2 rounded-lg"
                        disabled={disabled}
                    />
                </div>
            </div>
        </div>
    );
};

export default Card;
