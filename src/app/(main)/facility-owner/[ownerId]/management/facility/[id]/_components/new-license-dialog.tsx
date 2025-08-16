import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { UploadCloud } from 'lucide-react';
import { useState } from 'react';

const FACILITY_DETAILS = [
    { label: 'Name', value: 'Health Center A' },
    { label: 'Administrator', value: 'Public Health Facility' },
    { label: 'Type', value: '123 Main St, City, Country' },
    { label: 'Address', value: 'John Doe' },
    { label: 'KEPH Level', value: '+1234567890' },
    { label: 'Phone Number', value: '' },
    { label: 'Owner', value: '' },
    { label: 'Email', value: '' },
    { label: 'Category', value: '' },
    { label: 'Website', value: '' },
    { label: 'Registration Number', value: '' },
];

const ADDITIONAL_DETAILS = [
    { label: 'County', value: 'Nairobi' },
    { label: 'Sub-County', value: 'Westlands' },
    { label: 'Town', value: 'Parklands' },
    { label: 'Postal Address', value: '00100' },
    { label: 'Physical Address', value: '123 Main St, Nairobi' },
    { label: 'Facility Agent', value: 'LIC-2023-001' },
    { label: 'Applicant Name', value: 'Jane Smith' },
    { label: 'Applicant ID', value: '12345678' },
    { label: 'User Name', value: 'janesmith' },
    { label: 'User Email', value: 'jane@email.com' },
    { label: 'Last Modified', value: '5 May 2025' },
    { label: 'Bed Capacity', value: '50' },
];

type Props = {
    openDialog: boolean;
    setOpenDialog: (open: boolean) => void;
    dialogData?: any;
    onProceed?: () => void;
};

export default function NewLicenseDialog({
    openDialog,
    setOpenDialog,
    onProceed,
}: Props) {
    const [acceptDeclaration, setAcceptDeclaration] = useState(false);

    return (
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
            <DialogContent className="max-w-5xl">
                <DialogHeader>
                    <DialogTitle>New License Application</DialogTitle>
                    <DialogDescription>
                        Please input your details below and make the payment to
                        complete your application
                    </DialogDescription>
                </DialogHeader>

                {/* Body */}
                <div className="space-y-4 pt-5">
                    {/* Facility Details */}
                    <div className="rounded-lg border bg-white p-6 shadow">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Facility Details *
                        </h3>
                        <p className="mt-1 text-sm text-gray-600">
                            See all the facility’s details below
                        </p>

                        <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-2">
                            {FACILITY_DETAILS.map((detail) => (
                                <div key={detail.label} className="space-y-2">
                                    <Label>{detail.label}</Label>
                                    <Input value={detail.value} disabled />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* License Details*/}
                    <div className="rounded-lg border bg-white p-6 shadow">
                        <h3 className="text-lg font-semibold text-gray-900">
                            License Details *
                        </h3>
                        <p className="mt-1 text-sm text-gray-600">
                            See all the license details below
                        </p>

                        <div className="mt-6 space-y-6">
                            <div className="space-y-2">
                                <Label>License Type</Label>
                                <Select>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select License Type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="mobile">
                                            Mobile Money
                                        </SelectItem>
                                        <SelectItem value="bank">
                                            Bank Account
                                        </SelectItem>
                                        <SelectItem value="card">
                                            Card Account
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>License Fee</Label>
                                <Input disabled />
                            </div>
                        </div>
                    </div>

                    {/* Additional Facility Details */}
                    <div className="rounded-lg border bg-white p-6 shadow">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Additional Facility Details *
                        </h3>
                        <p className="mt-1 text-sm text-gray-600">
                            See all the facility’s additional details below
                        </p>

                        <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-2">
                            {ADDITIONAL_DETAILS.map((detail) => (
                                <div key={detail.label} className="space-y-2">
                                    <Label>{detail.label}</Label>
                                    <Input value={detail.value} disabled />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900">
                                Upload Accompanying Documents
                            </h2>
                            <p className="text-sm text-gray-600">
                                Attach a full list of medical personnel.{' '}
                                <a href="#" className="underline">
                                    Download Template
                                </a>
                            </p>
                        </div>
                        <div className="mt-2 flex flex-col items-center gap-3 rounded-xl border p-6 text-sm text-gray-600">
                            <UploadCloud />
                            <p>
                                <button className="font-semibold text-primary">
                                    Click to Upload
                                </button>{' '}
                                or Drag and Drop
                            </p>
                            <p>Excel file</p>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            Declaration
                        </h2>
                        <div className="flex items-center gap-3">
                            <Checkbox
                                onCheckedChange={(o) =>
                                    setAcceptDeclaration(o as boolean)
                                }
                                checked={acceptDeclaration}
                            />
                            <p className="text-sm text-gray-600">
                                I hereby declare that the details furnished
                                above are true, complete and correct to the best
                                of my knowledge and belief. In case any of the
                                above information is found to be false or untrue
                                or misleading or misrepresenting, I am aware
                                that I may be held liable for it
                            </p>
                        </div>
                    </div>
                </div>
                <div className="mt-12 flex justify-between pb-4">
                    <Button
                        variant={'outline'}
                        className="border-primary text-primary hover:bg-primary hover:text-white"
                    >
                        Cancel
                    </Button>
                    <Button disabled={!acceptDeclaration} onClick={onProceed}>
                        Proceed
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
