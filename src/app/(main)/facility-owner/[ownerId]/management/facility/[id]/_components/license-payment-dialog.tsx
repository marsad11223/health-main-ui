import { Button } from '@/components/ui/button';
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
import { useState } from 'react';

type Props = {
    openDialog: boolean;
    setOpenDialog: (open: boolean) => void;
    dialogData?: any;
    onProceed?: () => void;
};

export default function LicensePaymentDialog({
    openDialog,
    setOpenDialog,
    onProceed,
}: Props) {
    const [selectedMethod, setSelectedMethod] = useState<string>();

    return (
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle>
                        License Renewal Application Payment
                    </DialogTitle>
                    <DialogDescription>
                        Choose a method below to renew your license
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                    <Select
                        value={selectedMethod}
                        onValueChange={setSelectedMethod}
                    >
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select Payment Method" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="mobile">Mobile Money</SelectItem>
                            <SelectItem value="bank">Bank Account</SelectItem>
                            <SelectItem value="card">Card Account</SelectItem>
                        </SelectContent>
                    </Select>

                    {/* Mobile Money Inputs */}
                    {selectedMethod === 'mobile' && (
                        <div className="space-y-2">
                            <Label>Mobile Number</Label>
                            <Input
                                type="tel"
                                placeholder="Enter your mobile number"
                            />
                        </div>
                    )}

                    {/* Bank Account Inputs (Bank Name, Branch Name, Account Name, Account Number) */}
                    {selectedMethod === 'bank' && (
                        <>
                            <div className="space-y-2">
                                <Label>Bank Name</Label>
                                <Input
                                    type="text"
                                    placeholder="Enter your bank account number"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Branch Name</Label>
                                <Input
                                    type="text"
                                    placeholder="Enter your branch name"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Account Name</Label>
                                <Input
                                    type="text"
                                    placeholder="Enter your account name"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Account Number</Label>
                                <Input
                                    type="text"
                                    placeholder="Enter your account number"
                                />
                            </div>
                        </>
                    )}

                    {/* Card Account Inputs (Name on Card, expiry, number, cvv) */}
                    {selectedMethod === 'card' && (
                        <>
                            <div className="grid grid-cols-4 gap-4">
                                <div className="col-span-3 space-y-2">
                                    <Label>Name on Card</Label>
                                    <Input
                                        type="text"
                                        placeholder="Enter name on card"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Expiry Date</Label>
                                    <Input type="text" placeholder="01/30" />
                                </div>
                            </div>
                            <div className="grid grid-cols-4 gap-4">
                                <div className="col-span-3 space-y-2">
                                    <Label>Card Number</Label>
                                    <Input
                                        type="text"
                                        placeholder="Enter card number"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>CVV</Label>
                                    <Input type="text" placeholder="123" />
                                </div>
                            </div>
                        </>
                    )}
                </div>

                <div className="mt-9">
                    <p>Charges</p>
                    <ul>
                        <li className="flex justify-between px-6 py-3 text-gray-600">
                            <span>Application Fee</span>
                            <span>KES 5000</span>
                        </li>
                        <li className="flex justify-between px-6 py-3 text-gray-600">
                            <span>Processing Fee</span>
                            <span>KES 2000</span>
                        </li>
                        <li className="flex justify-between rounded-lg border px-6 py-3 font-semibold text-gray-900">
                            <span className="font-semibold">
                                Total Amount Due
                            </span>
                            <span className="font-semibold">KES 7000</span>
                        </li>
                    </ul>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 pb-4">
                    <Button
                        variant={'outline'}
                        className="border-primary text-primary hover:bg-primary hover:text-white"
                    >
                        Cancel
                    </Button>
                    <Button onClick={onProceed}>Pay</Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
