'use client';

import { HealthProLogo } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { DataTable } from '@/components/common/data-table';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import FileUploadModal from '@/components/features/requisition//upload-facility-docx-dialog';
import { useState } from 'react';
import PurchaseSuccessModal from '@/components/features/requisition/purchase-success-modal';
import OrderSubmissionModal from '@/components/features/requisition/order-submission-dialog';

interface DeliveryNoteDialogProps {
    selectedNote: any;
    onClose: () => void;
}

export function DeliveryNoteDialog({
    selectedNote,
    onClose,
}: DeliveryNoteDialogProps) {
    const handleClose = () => {
        onClose();
    };
    const [fileUploadDialog, setFileUploadDialog] = useState(false);
    const [openSubmissionDialog, setOpenSubmissionDialog] = useState(false);
    const [openSuccessDialog, setOpenSuccessDialog] = useState(false);

    if (!selectedNote) return null;

    return (
        <>
            <Dialog open={!!selectedNote} onOpenChange={handleClose}>
                <DialogContent className="max-w-4xl">
                    <DialogHeader>
                        <div className="mb-4 flex justify-center">
                            <HealthProLogo className="h-4 w-20 sm:w-full lg:h-5 xl:h-6" />
                        </div>
                        <DialogTitle className="text-2xl">
                            Delivery Note
                        </DialogTitle>
                    </DialogHeader>
                    <div className="mb-8 space-y-10">
                        <div className="flex items-center justify-between">
                            <div className="flex text-[#475467]">
                                <h3 className="mr-2">Delivery Note ID:</h3>
                                <p>{selectedNote.id}</p>
                            </div>
                            <div className="flex text-[#475467]">
                                <h3 className="mr-2">Date:</h3>
                                <p>{selectedNote.date}</p>
                            </div>
                        </div>

                        <div className="mb-6 grid grid-cols-2 gap-4">
                            <div>
                                <p className="mb-4 text-[#475467]">From</p>
                                <div className="space-y-1">
                                    <p className="font-semibold">
                                        {selectedNote.from.name}
                                    </p>
                                    <p>{selectedNote.from.address}</p>
                                    <p>{selectedNote.from.city}</p>
                                    <p>{selectedNote.from.email}</p>
                                </div>
                            </div>
                            <div>
                                <p className="mb-4 text-[#475467]">To</p>
                                <div className="space-y-1">
                                    <p className="font-semibold">
                                        {selectedNote.to.name}
                                    </p>
                                    <p>{selectedNote.to.address}</p>
                                    <p>{selectedNote.to.city}</p>
                                    <p>{selectedNote.to.email}</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="mb-2 flex justify-between">
                                <p className="">View Items</p>
                                <Button onClick={() => window.print()}>
                                    Download CSV
                                </Button>
                            </div>
                            <DataTable
                                data={selectedNote.items}
                                columns={[
                                    {
                                        accessorKey: 'itemName',
                                        header: 'Item Name',
                                    },
                                    {
                                        accessorKey: 'serialNumber',
                                        header: 'Serial Number',
                                    },
                                    {
                                        accessorKey: 'partNumber',
                                        header: 'Part Number',
                                    },
                                    {
                                        accessorKey: 'description',
                                        header: 'Description',
                                    },
                                ]}
                            />
                        </div>

                        <div>
                            <h3 className="mb-2 font-semibold">
                                Hand-over Notes
                            </h3>
                            <ul className="list-disc pl-5">
                                {selectedNote.handoverNotes.map(
                                    (note: string, index: number) => (
                                        <li key={index}>{note}</li>
                                    ),
                                )}
                            </ul>
                        </div>
                        <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="item-1">
                                <AccordionTrigger className="flex text-sm font-semibold text-[#344054] no-underline">
                                    Linked Requisitions
                                </AccordionTrigger>
                                <AccordionContent className="">
                                    <span className="text-xs font-normal text-[#667085]">
                                        View all requisitions linked to this
                                        purchase order
                                    </span>
                                    <div className="mt-3 space-y-2">
                                        <Table className="rounded-lg border">
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>
                                                        Requisition ID
                                                    </TableHead>
                                                    <TableHead>
                                                        Sub-County
                                                    </TableHead>
                                                    <TableHead>
                                                        Total Devices Requested
                                                    </TableHead>
                                                    <TableHead>
                                                        Date Submitted
                                                    </TableHead>
                                                    <TableHead>
                                                        Action
                                                    </TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                <TableRow>
                                                    <TableCell>
                                                        REQ-MKN-2025-001
                                                    </TableCell>
                                                    <TableCell>
                                                        Makunei Sub-county
                                                    </TableCell>
                                                    <TableCell>24</TableCell>
                                                    <TableCell>
                                                        12/04/2025
                                                    </TableCell>

                                                    <TableCell>
                                                        <Button
                                                            size={'sm'}
                                                            variant={'link'}
                                                            disabled
                                                            //onClick={() =>
                                                            //    setOpenAddItemDialog(
                                                            //        true,
                                                            //    )
                                                            //}
                                                        >
                                                            View
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            </TableBody>
                                        </Table>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                        <div className="flex justify-between gap-4">
                            <Button variant="outline" onClick={handleClose}>
                                Close
                            </Button>
                            <Button
                                onClick={() => {
                                    setFileUploadDialog(true);
                                }}
                            >
                                Confirm & Dispatch
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
            <FileUploadModal
                open={fileUploadDialog}
                setOpenSuccessDialog={() => {}}
                action={() => setOpenSubmissionDialog(true)}
                onClose={() => {
                    setFileUploadDialog(false);
                }}
            />
            <OrderSubmissionModal
                open={openSubmissionDialog}
                onSubmission={() => {
                    setOpenSubmissionDialog(false);
                    setFileUploadDialog(false);
                    setOpenSuccessDialog(true);
                }}
                content={{
                    title: 'Confirm receipt',
                    titleDescription: 'Kindly confirm receipt of devices',
                    preHighlightedText:
                        'You are confirming receipt and dispatching',
                    highlightedText: ' 20 NEON TAB 11 INCH ',
                    postHighlightedText:
                        'devices as per Delivery Note #12345 dated 17-06-2025. Verify quantities match.',
                    buttonText: 'Confirm & Dispatch',
                }}
                onClose={() => {
                    setOpenSubmissionDialog(false);
                }}
            />
            <PurchaseSuccessModal
                open={openSuccessDialog}
                title="Delivery Note Verified"
                description="All items listed on the delivery note match the received items."
                onClose={() => setOpenSuccessDialog(false)}
            />
        </>
    );
}
