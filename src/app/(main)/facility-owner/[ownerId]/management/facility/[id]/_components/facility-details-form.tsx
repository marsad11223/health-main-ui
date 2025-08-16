'use client';

import AdditionalFacilityDetails from '@/components/features/facility-owner/facility/health-facility/common/additional-facility-details';
import Banks from '@/components/features/facility-owner/facility/health-facility/common/banks/banks';
import Department from '@/components/features/facility-owner/facility/health-facility/common/departments/department';
import Service from '@/components/features/facility-owner/facility/health-facility/common/service/service';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { getFormSchema } from '@/lib/constants/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { LucideIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

type FacilityData = {
    name: string;
    type: string;
    level: string;
    owner: string;
    category: string;
    registrationNumber: string;
    administrator: string;
    address: string;
    phone: string;
    email: string;
    website?: string;
};

interface InfoCardProps {
    title: string;
    paragraph?: string;
    children: React.ReactNode;
    className?: string;
}

interface InfoRowProps {
    label: string;
    value: string | React.ReactNode;
    icon?: LucideIcon;
}

// Components
const InfoCard: React.FC<InfoCardProps> = ({
    title,
    paragraph = '',
    children,
    className = '',
}) => (
    <div
        className={`rounded-lg border border-gray-200 bg-white p-6 ${className}`}
    >
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <p className="mb-4 text-sm text-gray-400">{paragraph}</p>
        <div className="">{children}</div>
    </div>
);

const InfoRow: React.FC<InfoRowProps> = ({ label, value, icon }) => (
    <Input
        type="text"
        label={label}
        startIcon={icon}
        value={value as string}
        disabled
    />
);

const FacilityDetailsForm = ({ data }: { data: any }) => {
    const router = useRouter();
    const facilityType = 'public';

    const formSchema = getFormSchema(facilityType); // Form will submit need specific Schema for here if form is editable
    type FormValues = z.infer<typeof formSchema>;

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            county: '',
            subCounty: '',
            town: '',
            postalAddress: '',
            physicalAddress: '',
            facilityAgent: '',
            applicantName: '',
            applicantId: '',
            userPhone: '',
            userEmail: '',
            last_modified: '',
            BedCapacity: '',
        },
    });
    console.log(data);

    useEffect(() => {
        form.reset({
            county: data?.county || '',
            subCounty: data?.subCounty || '',
            town: data?.town || '',
            postalAddress: data?.postalAddress || '',
            physicalAddress: data?.physicalAddress || '',
            facilityAgent: data?.facilityAgent || '',
            applicantName: data?.applicantName || '',
            applicantId: data?.applicantId || '',
            userPhone: data?.userPhone || '',
            userEmail: data?.userEmail || '',
            last_modified: data?.last_modified || '',
            BedCapacity: data?.BedCapacity || '',
        });
    }, [form, data]);

    const facilityData: FacilityData = {
        name: 'Makueni Health Centre',
        type: 'Health Centre',
        level: 'Level 3A',
        owner: 'County of Makueni',
        category: 'Ministry of Health',
        registrationNumber: 'P14/3383/091',
        administrator: 'Dr. James Doe',
        address: 'Makueni, Makueni',
        phone: '0712346578',
        email: 'mhc@gmail.com',
        website: 'www.makuenihc.go.ke',
    };

    return (
        <section>
            <div className="mb-6">
                <InfoCard
                    title="Facility Details"
                    paragraph="See all the facility’s details below"
                >
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <InfoRow label="Name" value={facilityData.name} />{' '}
                        <InfoRow
                            label="Administrator"
                            value={facilityData.administrator}
                        />
                        <InfoRow
                            label="Facility Type"
                            value={facilityData.type}
                        />
                        <InfoRow label="Address" value={facilityData.address} />
                        <InfoRow
                            label="KEPH Level"
                            value={facilityData.level}
                        />
                        <InfoRow
                            label="Phone Number"
                            value={facilityData.phone}
                        />
                        <InfoRow label="Owner" value={facilityData.owner} />
                        <InfoRow label="Email" value={facilityData.email} />
                        <InfoRow
                            label="Category"
                            value={facilityData.category}
                        />{' '}
                        {facilityData.website && (
                            <InfoRow
                                label="Website"
                                value={facilityData.website}
                            />
                        )}
                        <InfoRow
                            label="Registration Number"
                            value={facilityData.registrationNumber}
                        />
                    </div>
                </InfoCard>
            </div>

            <div>
                <Form {...form}>
                    <form onSubmit={() => {}}>
                        <AdditionalFacilityDetails
                            form={form}
                            facilityType={facilityType}
                        />
                    </form>
                </Form>
            </div>

            <div className="mt-6 space-y-6">
                <Department data={data?.departments} showAdd={false} />

                <Service data={data?.services} showAdd={false} />

                <Banks data={data?.banks} showAdd={false} />
            </div>

            <div className="mt-4 rounded-lg border border-gray-200 bg-white p-4">
                <div className="flex justify-end">
                    <Button onClick={() => router.back()} size={'lg'}>
                        Back
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default FacilityDetailsForm;
