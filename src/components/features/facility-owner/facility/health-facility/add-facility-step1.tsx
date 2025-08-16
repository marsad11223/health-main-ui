import { StatusBadge } from '@/components/common/status-badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LucideIcon } from 'lucide-react';

const FACILITY_DATA = [
    {
        label: 'Facility Name',
        value: 'Makueni Health Centre',
    },
    {
        label: 'Facility Code',
        value: 'MHC123456',
    },
    {
        label: 'Facility FID',
        value: 'FID123456',
    },
    {
        label: 'Registration Number',
        value: 'P14/3383/091',
    },
    {
        label: 'Facility Owner',
        value: 'County of Makueni',
    },
    {
        label: 'Facility Owner Type',
        value: 'County Government',
    },
    {
        label: 'Owner Board Registration Number',
        value: 'BRN123456',
    },
    {
        label: 'Owner Current License Number',
        value: 'LN123456',
    },
    {
        label: 'Facility Type',
        value: 'Health Centre',
    },
    {
        label: 'Facility Category',
        value: 'Ministry of Health',
    },
    {
        label: 'Facility Level',
        value: 'Level 3A',
    },
    {
        label: 'Operational Status',
        value: 'Operational',
    },
    {
        label: 'Approved',
        value: 'Yes',
    },
];

const LICENSE_DATA = [
    {
        label: 'Current License Type',
        value: 'Comprehensive Health Center',
    },
    {
        label: 'Current License Number',
        value: 'LN123456',
    },
    {
        label: 'Current Renewal Date',
        value: '1st Sept. 2020',
    },
    {
        label: 'Current License Expiry Date',
        value: '22nd Oct. 2024',
    },
    {
        label: 'License Renewal Duration',
        value: '3 Years',
    },
    {
        label: 'Regulatory Body',
        value: 'Ministry of Health',
    },
];

const InfoRow = ({
    label,
    value,
    icon,
}: {
    label: string;
    value: string | React.ReactNode;
    icon?: LucideIcon;
}) => (
    <Input
        type="text"
        label={label}
        startIcon={icon}
        value={value as string}
        disabled
    />
);

export function AddFacilityStep1() {
    return (
        <div className="space-y-6">
            <div className="rounded-lg border border-gray-200 bg-white p-6">
                <h3 className="text-lg font-semibold text-gray-900">
                    Facility Details
                </h3>
                <p className="mb-4 text-sm text-gray-400">
                    See all the facility’s details below
                </p>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {FACILITY_DATA.map((item) => (
                        <InfoRow
                            key={item.label}
                            label={item.label}
                            value={item.value}
                        />
                    ))}
                </div>
            </div>

            <div className="rounded-lg border border-gray-200 bg-white p-6">
                <h3 className="text-lg font-semibold text-gray-900">
                    License Details
                </h3>
                <p className="mb-4 text-sm text-gray-400">
                    See all the license details below
                </p>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {LICENSE_DATA.map((item) => (
                        <InfoRow
                            key={item.label}
                            label={item.label}
                            value={item.value}
                        />
                    ))}
                    <div className="space-y-1.5">
                        <Label className="text-gray-700">License Status</Label>
                        <StatusBadge>Valid</StatusBadge>
                    </div>
                </div>
            </div>
        </div>
    );
}
