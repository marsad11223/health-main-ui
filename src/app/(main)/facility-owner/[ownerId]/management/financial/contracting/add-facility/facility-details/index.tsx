import React, { JSX } from 'react';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';

export const FrameScreen = ({ data }: any): JSX.Element => {
    const {
        title,
        name,
        sectionTitles = [],
        facilityInfo = {},
        licenseData = [],
        locationData = {},
        contactInfo = [],
        personalInfo = [],
    }: any = data || {};
    return (
        <div className="flex w-full flex-col items-start gap-4 p-4">
            <div className="flex w-full flex-col gap-2">
                <h2 className="text-base font-semibold leading-7 text-gray-700">
                    {sectionTitles[0]}
                </h2>
                <div className="flex flex-wrap gap-2.5 p-2.5">
                    {facilityInfo?.info?.map((item: any, index: number) => (
                        <div key={index} className="min-w-[300px] flex-1">
                            <div className="text-sm font-normal leading-7 text-gray-700">
                                <span className="text-sm leading-7 text-[#344053]">
                                    {item.label}
                                    &nbsp;&nbsp;
                                </span>
                                <span className="font-semibold">
                                    {item.value}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
                <section className="flex flex-wrap gap-2.5 p-2.5">
                    {licenseData.map((license: any, index: number) => (
                        <div key={index} className="min-w-[300px] flex-1">
                            <p className="font-['Inter',Helvetica] text-sm leading-7 text-[#344053]">
                                <span>{license.label}</span>
                                <span className="ml-2 font-bold">
                                    {license.value}
                                </span>
                            </p>
                        </div>
                    ))}
                </section>
                <Card className="w-full border-none shadow-none">
                    <CardContent className="flex items-start p-2.5">
                        <div className="flex flex-col items-start">
                            <p className="text-sm font-normal leading-7 text-gray-700">
                                <span className="text-[#344053]">
                                    {facilityInfo.physicalBedCount}
                                </span>
                                <span className="font-bold">
                                    {' '}
                                    {facilityInfo.physicalBedCount}
                                </span>
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="flex w-full flex-col gap-2">
                <h2 className="text-base font-semibold leading-7 text-gray-700">
                    {sectionTitles[1]}
                </h2>
                <section className="flex flex-wrap gap-2.5 p-2.5">
                    {licenseData.map((license: any, index: number) => (
                        <div key={index} className="min-w-[300px] flex-1">
                            <p className="font-['Inter',Helvetica] text-sm leading-7 text-[#344053]">
                                <span>{license.label}</span>
                                <span className="ml-2 font-bold">
                                    {license.value}
                                </span>
                            </p>
                        </div>
                    ))}
                </section>
                <div className="flex flex-wrap gap-2.5 p-2.5">
                    {licenseData.map((license: any, index: number) => (
                        <div
                            key={index}
                            className="flex h-8 flex-col items-start"
                        >
                            <div className="text-sm font-normal leading-7 text-gray-700">
                                <span className="text-[#344053]">
                                    {license.label}&nbsp;&nbsp;&nbsp;&nbsp;{' '}
                                </span>
                                <span className="font-bold">
                                    {license?.number}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Separator className="w-full" />

            <div className="flex w-full flex-col gap-2">
                <h2 className="text-base font-semibold leading-7 text-gray-700">
                    {sectionTitles[2]}
                </h2>
                <div className="flex flex-col gap-2.5 p-2.5 md:flex-row">
                    {locationData?.info?.map((item: any, index: number) => (
                        <div key={index} className="h-8 flex-1">
                            <div className="text-sm font-normal leading-7 text-gray-700">
                                <span className="text-sm leading-7 text-[#344053]">
                                    {item.label.padEnd(25, '\u00A0')}
                                </span>
                                <span className="font-semibold">
                                    {item.value}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Separator className="w-full" />

            <div className="flex w-full flex-col gap-2.5 p-2.5 md:flex-row">
                <div className="flex w-full flex-row items-center justify-between md:max-w-[300px]">
                    <p className="font-inter text-sm leading-7 text-gray-700">
                        <span className="text-[#344053]">
                            {locationData.label}
                        </span>
                    </p>
                    <span className="text-right font-semibold">
                        {' '}
                        {locationData.value}
                    </span>
                </div>
            </div>

            <Separator className="w-full" />
            <section className="flex w-full flex-col items-start gap-8 p-2.5 md:flex-row">
                {facilityInfo?.info?.map((info: any, index: number) => (
                    <div key={index} className="h-8 flex-1">
                        <p className="font-inter min-w-[300px] flex-1 text-sm leading-7 text-gray-700">
                            <span className="font-normal text-[#344053]">
                                {info.label}
                            </span>
                            <span className="ml-2 font-semibold">
                                {info.value}
                            </span>
                        </p>
                    </div>
                ))}
            </section>

            <div className="flex w-full flex-col gap-2">
                <h2 className="text-base font-semibold leading-7 text-gray-700">
                    {sectionTitles[3]}
                </h2>
                <div className="flex w-full flex-col gap-2.5 p-2.5 md:flex-row">
                    {contactInfo.map((info: any, index: number) => (
                        <div
                            key={index}
                            className="flex h-8 flex-col items-start"
                        >
                            <div className="font-inter min-w-[300px] flex-1 text-sm leading-7 text-gray-700">
                                <span className="pr-2 text-[#344053]">
                                    {info.label}
                                </span>
                                <span className="font-semibold">
                                    {info.value}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Separator className="w-full" />

            <div className="flex w-full flex-col gap-2">
                <h2 className="text-base font-semibold leading-7 text-gray-700">
                    {sectionTitles[4]}
                </h2>
                <Card className="border-none shadow-none">
                    <CardContent className="flex flex-col items-start gap-2.5 p-2.5 md:flex-row">
                        {personalInfo.map((info: any, index: number) => (
                            <div
                                key={index}
                                className={`${info.width} flex h-8 flex-col items-start`}
                            >
                                <div className="self-stretch text-sm font-normal leading-7 text-gray-700">
                                    <span className="text-sm font-normal leading-7 text-[#344053]">
                                        {info.label.padEnd(30, '\u00A0')}
                                    </span>
                                    <span className="font-semibold">
                                        {info.value}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            <Separator className="w-full" />

            <div className="flex w-full items-start gap-8 p-2.5">
                {contactInfo.map((info: any, index: number) => (
                    <div
                        key={index}
                        className="flex flex-col items-center md:flex-row"
                    >
                        <span className="text-sm font-normal leading-7 text-[#344053]">
                            {info.label}
                        </span>
                        <span className="ml-6 text-sm font-semibold leading-7">
                            {info.value}
                        </span>
                    </div>
                ))}
            </div>

            <Separator className="w-full" />

            <div className="flex w-full items-start gap-2.5 p-2.5">
                <div className="flex items-start">
                    <p className="text-sm font-normal leading-7 text-gray-700">
                        <span className="text-[#344053]">{title}:</span>
                        <span className="ml-8 font-semibold">{name}</span>
                    </p>
                </div>
            </div>
        </div>
    );
};
