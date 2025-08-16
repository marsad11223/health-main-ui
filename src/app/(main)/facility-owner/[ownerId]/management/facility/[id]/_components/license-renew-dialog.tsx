import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FacilityLicense } from '@/types/types';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { UploadCloud } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { useState, useRef } from 'react';

const SERVICE_QUESTIONS = [
    'Do you have a HDU/ICU?',
    'Do you have a dialysis unit?',
    'Do you have radiology services?',
    'Do you have ambulance services?',
    'Do you have a morgue/cold room?',
    'Do you have an oxygen plant?',
];

type Props = {
    openDialog: boolean;
    setOpenDialog: (open: boolean) => void;
    dialogData?: FacilityLicense;
    onProceed?: () => void;
};

export default function LicenseRenewalDialog({
    openDialog,
    setOpenDialog,
    dialogData,
    onProceed,
}: Props) {
    const [acceptDeclaration, setAcceptDeclaration] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    return (
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
            <DialogContent showCloseIcon className="max-w-4xl">
                <DialogHeader>
                    <DialogTitle>License Renewal</DialogTitle>
                    <DialogDescription>
                        Please update your details below and make the payment to
                        complete your application
                    </DialogDescription>
                    <div className="space-y-4 py-6">
                        <div className="rounded-xl border p-6">
                            <div>
                                <h2 className="font-semibold text-gray-900">
                                    Facility Details
                                </h2>
                                <p className="text-sm text-gray-600">
                                    See all the facility&apos;s details below
                                </p>
                            </div>
                            <div className="grid grid-cols-1 gap-5 pt-6 md:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label>Name</Label>
                                    <Input
                                        disabled
                                        value={dialogData?.number}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label>Facility Type</Label>
                                    <Input disabled value={dialogData?.fees} />
                                </div>
                                <div className="grid gap-2">
                                    <Label>Last Renewal Date</Label>
                                    <Input disabled value={dialogData?.type} />
                                </div>
                            </div>
                        </div>
                        <div className="rounded-xl border p-6">
                            <div>
                                <h2 className="font-semibold text-gray-900">
                                    Facility Services
                                </h2>
                                <p className="text-sm text-gray-600">
                                    Verify the details below
                                </p>
                            </div>
                            <div className="space-y-4 pt-6">
                                {SERVICE_QUESTIONS.map((question, index) => (
                                    <div key={index}>
                                        <Label>{question}</Label>
                                        <RadioGroup
                                            defaultValue="yes"
                                            className="mt-1 flex gap-4"
                                        >
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem
                                                    value="yes"
                                                    id="yes"
                                                />
                                                <Label htmlFor="yes">Yes</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem
                                                    value="no"
                                                    id="no"
                                                />
                                                <Label htmlFor="no">No</Label>
                                            </div>
                                        </RadioGroup>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <div>
                                <h2 className="font-semibold text-gray-900">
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
                                {selectedFile ? (
                                    <>
                                        <button
                                            className="font-semibold text-primary"
                                            onClick={() =>
                                                fileInputRef.current?.click()
                                            }
                                        >
                                            Change File
                                        </button>
                                        <span className="text-xs text-gray-700">
                                            Selected file: {selectedFile.name}
                                        </span>
                                    </>
                                ) : (
                                    <>
                                        <p>
                                            <button
                                                className="font-semibold text-primary"
                                                onClick={() =>
                                                    fileInputRef.current?.click()
                                                }
                                            >
                                                Click to Upload
                                            </button>{' '}
                                            or Drag and Drop
                                        </p>
                                        <p>Excel File</p>
                                    </>
                                )}
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    className="hidden"
                                    accept=".xls,.xlsx"
                                    multiple={false}
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        setSelectedFile(file || null);
                                    }}
                                />
                            </div>
                        </div>
                        <div>
                            <div>
                                <h2 className="font-semibold text-gray-900">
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
                                        I hereby declare that the details
                                        furnished above are true, complete and
                                        correct to the best of my knowledge and
                                        belief. In case any of the above
                                        information is found to be false or
                                        untrue or misleading or misrepresenting,
                                        I am aware that I may be held liable for
                                        it
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-6 flex justify-between pb-4">
                        <Button
                            variant={'outline'}
                            className="border-primary text-primary hover:bg-primary hover:text-white"
                        >
                            Cancel
                        </Button>
                        <Button
                            disabled={!acceptDeclaration}
                            onClick={onProceed}
                        >
                            Proceed
                        </Button>
                    </div>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    );
}
