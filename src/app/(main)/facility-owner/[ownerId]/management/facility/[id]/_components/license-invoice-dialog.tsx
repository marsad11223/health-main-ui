import { HealthProLogo } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

type Props = {
    openDialog: boolean;
    setOpenDialog: (open: boolean) => void;
    dialogData?: any;
    onProceed?: () => void;
};

export default function LicenseInvoiceDialog({
    openDialog,
    setOpenDialog,
    onProceed,
}: Props) {
    return (
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
            <DialogContent className="max-w-4xl">
                <div className="flex justify-center pb-4">
                    <HealthProLogo className="w-52" />
                </div>
                <DialogHeader>
                    <DialogTitle>INVOICE</DialogTitle>
                    <DialogDescription>
                        <span className="flex justify-between">
                            <span>Invoice ID: #234567</span>
                            <span>Invoice Date: 25/06/2025</span>
                        </span>
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-6 py-6">
                    <hr className="pb-2" />

                    {/* Head */}
                    <div className="flex justify-between">
                        <ul className="space-y-2">
                            <li className="pb-1">From</li>
                            <li className="font-semibold">HealthPro</li>
                            <li>PO BOX 00100</li>
                            <li>Nairobi</li>
                            <li>info@healthpro.co.ke</li>
                        </ul>
                        <ul className="space-y-2">
                            <li className="pb-1">To</li>
                            <li className="font-semibold">
                                Makueni Health Center
                            </li>
                            <li>PO BOX 00100</li>
                            <li>Nairobi</li>
                            <li>mhc@gmail.com</li>
                        </ul>
                    </div>

                    {/* Table */}
                    <div className="py-4">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Description</TableHead>
                                    <TableHead></TableHead>
                                    <TableHead className="text-right">
                                        Amount
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell className="font-medium">
                                        Application for Facility Renewal
                                    </TableCell>
                                    <TableCell></TableCell>
                                    <TableCell className="text-right">
                                        KES 250.00
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="font-medium">
                                        Accrued Fines
                                    </TableCell>
                                    <TableCell></TableCell>
                                    <TableCell className="text-right">
                                        KES 0.00
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="font-medium"></TableCell>
                                    <TableCell>Total Amount</TableCell>
                                    <TableCell className="text-right">
                                        KES 250.00
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="font-medium"></TableCell>
                                    <TableCell>Amount Paid</TableCell>
                                    <TableCell className="text-right">
                                        KES 0.00
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="font-medium"></TableCell>
                                    <TableCell className="font-bold">
                                        Balance Due
                                    </TableCell>
                                    <TableCell className="text-right">
                                        KES 250.00
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </div>

                    {/* Notes */}
                    <div className="space-y-3 py-4 text-gray-600">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Invoice Notes
                        </h3>
                        <p>
                            All amounts shown are in KES, unless otherwise
                            stated.
                        </p>
                        <p>
                            It may take a few moments for this transaction to
                            reflect in your account after a payment is made.
                            Kindly be patient and the system will automatically
                            update your transaction.
                        </p>
                        <p>
                            If it takes more than 24 Hours without ny update,
                            please contact support at{' '}
                            <a
                                href="mailto:customersupport@healthpro.co.ke"
                                className="text-blue-600 hover:underline"
                            >
                                customersupport@healthpro.co.ke
                            </a>
                        </p>
                    </div>
                </div>
                <div className="mt-6 flex justify-between pb-4">
                    <Button
                        variant={'outline'}
                        className="border-primary text-primary hover:bg-primary hover:text-white"
                        onClick={() => setOpenDialog(false)}
                    >
                        Back
                    </Button>
                    <Button onClick={onProceed}>Proceed</Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
