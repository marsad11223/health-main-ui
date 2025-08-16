'use client';

import { HealthProLogo } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { DeliveryNote, DeliveryNoteDetails } from '@/types/types';
import { File } from '@/assets/svgs';
import { Plus, Upload } from 'lucide-react';
import { useState, useEffect } from 'react';
import { DeliveryNoteBulkUploadDialog } from '@/components/features/delivery-notes/delivery-note-bulk-upload-dialog';
import {
    DeliveryItem,
    DeliveryNoteAddItemDialog,
} from '@/components/features/delivery-notes/delivery-note-add-item-dialog';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from '@/components/ui/pagination';
import { AlertTriangle } from 'lucide-react';
import PurchaseSuccessModal from '@/components/features/requisition/purchase-success-modal';
import {
    useCreateDeliveryNoteMutation,
    useGetSingleDeliveryNoteQuery,
    useUpdateDeliveryNoteMutation,
} from '@/store/api-slices/moh/programs/uhc/delivery-notes/delivery-notes-api';

interface DeliveryNoteDialogProps {
    selectedNote: DeliveryNote | null;
    onClose: () => void;
    isCreate?: boolean; // true for create, false for update
}

//will get follwoign in selectedNote
// {
//     "id": "MAT-PRE-2025-00001",
//     "dateOfDispatch": "2025-07-18",
//     "county": "Tiberbu",
//     "status": "Completed",
//     "totalItems": 1
// }
export function DeliveryNoteDialog({
    selectedNote,
    onClose,
    isCreate = true, // Default to create mode
}: DeliveryNoteDialogProps) {
    const handleClose = () => {
        onClose();
    };
    const [bulkUploadOpen, setBulkUploadOpen] = useState(false);
    const [deliveryDetail, setDeliveryDetail] =
        useState<DeliveryNoteDetails | null>(null);
    const [items, setItems] = useState<DeliveryItem[]>([]);
    const [itemDialogOpen, setItemDialogOpen] = useState(false);
    const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
    const [deliveryNoteId, setDeliveryNoteId] = useState<string>('');
    const [editingItemIndex, setEditingItemIndex] = useState<number | null>(
        null,
    );

    const [createDeliveryNote, { isLoading: isCreating }] =
        useCreateDeliveryNoteMutation();
    const [updateDeliveryNote, { isLoading: isUpdating }] =
        useUpdateDeliveryNoteMutation();

    // Fetch delivery note details for update mode
    const { data: singleDeliveryNoteData } = useGetSingleDeliveryNoteQuery(
        { note_id: selectedNote?.id || '' }, // Static ID for now
        { skip: isCreate }, // Only fetch when in update mode
    );

    const isLoading = isCreating || isUpdating;
    useEffect(() => {
        if (!isCreate && singleDeliveryNoteData?.data) {
            // Map API items_detail to your DeliveryItem format
            const mappedItems = (
                singleDeliveryNoteData.data.items_detail || []
            ).map((item: any) => ({
                itemName: item.item_code || '', // or whatever your field expects
                serialNumber: item.serial || '',
                serial2: item.serial2 || '',
                simSerial: item.sim_serial || '',
                deviceType: item.device_type || '',
                partNumber: item.part || '',
                description: item.note || '',
            }));
            setItems(mappedItems);
            setDeliveryDetail(singleDeliveryNoteData.data);
            // If you have other fields to populate, do it here
        }
    }, [isCreate, singleDeliveryNoteData]);

    // Function to check if items are complete (not draft)
    const checkIsDraft = (items: DeliveryItem[]): number => {
        const hasIncompleteItems = items.some(
            (item) =>
                !item.itemName ||
                item.itemName === '' ||
                !item.serialNumber ||
                item.serialNumber === '' ||
                !item.partNumber ||
                item.partNumber === '' ||
                !item.deviceType ||
                item.deviceType === '',
        );
        return hasIncompleteItems ? 1 : 0;
    };

    // Function to transform items to API format
    const transformItemsToApiFormat = (items: DeliveryItem[]) => {
        return items.map((item) => ({
            item_code: item.itemName || 'PHONE', //item.itemName, // Using itemName as item_code for now
            serial: item.serialNumber || '',
            serial2: item.serial2 || '',
            sim_serial: item.simSerial || '',
            device_type: item.deviceType || '',
            part: item.partNumber || '',
            note: item.description || '',
        }));
    };

    const handleDispatchToCounty = async () => {
        try {
            if (isCreate) {
                // Create mode
                const payload = {
                    po_id: 'PUR-ORD-2025-00001', // Static PO ID
                    is_draft: checkIsDraft(items),
                    items: transformItemsToApiFormat(items),
                };

                const response = await createDeliveryNote(payload).unwrap();

                // Handle success response
                if (response.status === 'success') {
                    setDeliveryNoteId(response.data?.delivery_note || '');
                    setOpenSuccessDialog(true);
                    console.log('Delivery note created:', response.data);
                }
            } else {
                // Update mode
                const payload = {
                    dn_id: selectedNote?.id || '', // Static DN ID
                    is_draft: checkIsDraft(items),
                    items: transformItemsToApiFormat(items),
                };

                const response = await updateDeliveryNote(payload).unwrap();

                // Handle success response
                if (response.status === 'success') {
                    setDeliveryNoteId(selectedNote?.id || '');
                    setOpenSuccessDialog(true);
                    console.log('Delivery note updated:', response.data);
                }
            }
        } catch (error) {
            console.error(
                `Failed to ${isCreate ? 'create' : 'update'} delivery note:`,
                error,
            );
            // You might want to show an error toast here
        }
    };

    const handleAddItem = (item: DeliveryItem) => {
        if (editingItemIndex !== null) {
            // Update existing item
            setItems((prev) =>
                prev.map((existingItem, index) =>
                    index === editingItemIndex ? item : existingItem,
                ),
            );
            setEditingItemIndex(null);
        } else {
            // Add new item
            setItems((prev) => [...prev, item]);
        }
    };

    const handleEditItem = (index: number) => {
        setEditingItemIndex(index);
        setItemDialogOpen(true);
    };

    const handleRemoveItem = (index: number) => {
        setItems((prev) => prev.filter((_, i) => i !== index));
    };

    if (!selectedNote) return null;

    // const isDetailedNote = 'from' in selectedNote && 'to' in selectedNote;

    const itemsOrdered = 2; //(selectedNote as any)?.totalItems ?? 234;
    const itemsAdded = items.length;
    const isDraft = checkIsDraft(items) === 1;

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
                                <p>
                                    {deliveryDetail?.posting_date ||
                                        selectedNote?.dateOfDispatch}
                                </p>
                            </div>
                        </div>

                        {deliveryDetail && (
                            <>
                                <div className="mb-6 grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="mb-4 text-[#475467]">
                                            From
                                        </p>
                                        <div className="space-y-1">
                                            <p className="font-semibold">
                                                {deliveryDetail.supplier}
                                            </p>
                                            <p>
                                                {
                                                    deliveryDetail.supplier_address
                                                }
                                            </p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="mb-4 text-[#475467]">
                                            To
                                        </p>
                                        <div className="space-y-1">
                                            <p className="font-semibold">
                                                {deliveryDetail.county}
                                            </p>
                                            <p>
                                                {deliveryDetail.county_address}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    {items.length > 0 && (
                                        <div className="mb-2 flex justify-between">
                                            <p className="">View Items</p>
                                            <Button
                                            // onClick={() => window.print()}
                                            >
                                                Download CSV
                                            </Button>
                                        </div>
                                    )}

                                    {items.length > 0 && (
                                        <div className="flex justify-end gap-4">
                                            <Button
                                                size={'sm'}
                                                onClick={() => {
                                                    setBulkUploadOpen(true);
                                                }}
                                            >
                                                <Upload /> Upload CSV
                                            </Button>
                                            <Button
                                                size={'sm'}
                                                onClick={() =>
                                                    setItemDialogOpen(true)
                                                }
                                            >
                                                <Plus /> Add
                                            </Button>
                                        </div>
                                    )}
                                    {items.length > 0 ? (
                                        <div className="space-y-3">
                                            <div className="grid overflow-x-auto">
                                                <Table>
                                                    <TableHeader>
                                                        <TableRow>
                                                            <TableHead>
                                                                Item Name
                                                            </TableHead>
                                                            <TableHead>
                                                                Serial Number
                                                            </TableHead>
                                                            <TableHead>
                                                                Part Number
                                                            </TableHead>
                                                            <TableHead>
                                                                Description
                                                            </TableHead>
                                                            <TableHead className="text-right">
                                                                Actions
                                                            </TableHead>
                                                        </TableRow>
                                                    </TableHeader>
                                                    <TableBody>
                                                        {items.map(
                                                            (item, index) => (
                                                                <TableRow
                                                                    key={index}
                                                                >
                                                                    <TableCell className="whitespace-nowrap">
                                                                        {
                                                                            item.itemName
                                                                        }
                                                                    </TableCell>
                                                                    <TableCell>
                                                                        {
                                                                            item.serialNumber
                                                                        }
                                                                    </TableCell>
                                                                    <TableCell>
                                                                        {
                                                                            item.partNumber
                                                                        }
                                                                    </TableCell>
                                                                    <TableCell>
                                                                        {
                                                                            item.description
                                                                        }
                                                                    </TableCell>
                                                                    <TableCell className="text-right">
                                                                        <Button
                                                                            size="sm"
                                                                            variant={
                                                                                'ghost'
                                                                            }
                                                                            onClick={() =>
                                                                                handleEditItem(
                                                                                    index,
                                                                                )
                                                                            }
                                                                        >
                                                                            Edit
                                                                        </Button>
                                                                        <Button
                                                                            size="sm"
                                                                            variant={
                                                                                'ghost'
                                                                            }
                                                                            className="text-destructive"
                                                                            onClick={() =>
                                                                                handleRemoveItem(
                                                                                    index,
                                                                                )
                                                                            }
                                                                        >
                                                                            Delete
                                                                        </Button>
                                                                    </TableCell>
                                                                </TableRow>
                                                            ),
                                                        )}
                                                    </TableBody>
                                                </Table>

                                                <Pagination className="hidden">
                                                    <PaginationContent>
                                                        <PaginationItem>
                                                            <PaginationPrevious href="#" />
                                                        </PaginationItem>
                                                        <PaginationItem>
                                                            <PaginationLink href="#">
                                                                1
                                                            </PaginationLink>
                                                        </PaginationItem>
                                                        <PaginationItem>
                                                            <PaginationEllipsis />
                                                        </PaginationItem>
                                                        <PaginationItem>
                                                            <PaginationNext href="#" />
                                                        </PaginationItem>
                                                    </PaginationContent>
                                                </Pagination>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="my-24 flex flex-col items-center justify-center gap-2">
                                            <File className="h-28" />
                                            <h2 className="text-lg font-semibold">
                                                No Items Found
                                            </h2>
                                            <p className="max-w-lg text-center">
                                                Add items manually or bulk
                                                upload a list with all the items
                                                using this template. Kindly
                                                ensure the format is in XLS or
                                                CSV.
                                            </p>
                                            <div className="flex items-center gap-4">
                                                <Button
                                                    variant={'outline'}
                                                    onClick={() => {
                                                        setBulkUploadOpen(true);
                                                    }}
                                                >
                                                    <Upload />
                                                    <span>Bulk Upload</span>
                                                </Button>
                                                <Button
                                                    onClick={() =>
                                                        setItemDialogOpen(true)
                                                    }
                                                >
                                                    <Plus />
                                                    <span>Add</span>
                                                </Button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="w-auto bg-[#F4F5F7] p-4">
                                    <h3 className="mb-2 font-semibold">
                                        Items Ordered : {itemsOrdered}
                                    </h3>
                                    <p className="text-[#475467]">
                                        Items Added : {items.length}
                                    </p>
                                </div>
                                <div>
                                    {/* <p className="mb-3 text-sm font-semibold text-[#344054]">
                                        Vendor Remarks
                                    </p>
                                    <Textarea
                                        rows={4}
                                        placeholder="Partial fulfillment due to limited stock , expected to complete delivery by 28th June 2025."
                                        value={vendorRemarks}
                                        onChange={(e) =>
                                            setVendorRemarks(e.target.value)
                                        }
                                    /> */}
                                    {/* Alert logic after Vendor Remarks */}
                                    {itemsAdded > itemsOrdered && (
                                        <div className="mt-4 flex gap-4 rounded-xl border border-[#0270BD] bg-[#E6FBFB] p-4 text-[#0270BD]">
                                            <div>
                                                <AlertTriangle />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-semibold">
                                                    Uploaded Quantities Exceed
                                                    Requisitioned Amounts
                                                </h4>
                                                <p className="text-xs font-light sm:text-sm sm:font-normal">
                                                    Please review and adjust the
                                                    uploaded item quantities to
                                                    ensure they do not surpass
                                                    the originally requested
                                                    amounts before proceeding.
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                    {itemsAdded < itemsOrdered && !isDraft && (
                                        <div className="mt-4 flex gap-4 rounded-xl border border-[#0270BD] bg-[#E6FBFB] p-4 text-[#0270BD]">
                                            <div>
                                                <AlertTriangle />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-semibold">
                                                    Selected Requisitions Exceed
                                                    Available Stock
                                                </h4>
                                                <p className="text-xs font-light sm:text-sm sm:font-normal">
                                                    The total quantity in this
                                                    Purchase Order exceeds the
                                                    available stock. You may
                                                    proceed by marking the
                                                    delivery as a partial
                                                    fulfillment.
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* <div>
                                    <h3 className="mb-2 font-semibold">
                                        Selected Requisitions Exceed Available
                                        Stock
                                    </h3>
                                    <ul className="list-disc pl-5">
                                        {selectedNote.handoverNotes.map(
                                            (note: string, index: number) => (
                                                <li key={index}>{note}</li>
                                            ),
                                        )}
                                    </ul>
                                </div> */}
                            </>
                        )}

                        <div className="flex justify-between gap-4">
                            <Button variant="outline" onClick={handleClose}>
                                Close
                            </Button>
                            <Button
                                onClick={handleDispatchToCounty}
                                disabled={
                                    itemsAdded > itemsOrdered || isLoading
                                }
                            >
                                {isLoading
                                    ? isCreate
                                        ? 'Creating...'
                                        : 'Updating...'
                                    : isDraft
                                      ? 'Save as Draft'
                                      : itemsAdded < itemsOrdered
                                        ? 'Mark as Partial Fulfillment'
                                        : isCreate
                                          ? 'Dispatch to County'
                                          : 'Update Delivery Note'}
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            <DeliveryNoteAddItemDialog
                open={itemDialogOpen}
                onOpenChange={setItemDialogOpen}
                onSubmit={handleAddItem}
                editingItem={
                    editingItemIndex !== null
                        ? items[editingItemIndex]
                        : undefined
                }
                deliveryItems={[]}
            />
            <DeliveryNoteBulkUploadDialog
                open={bulkUploadOpen}
                onOpenChange={setBulkUploadOpen}
                onSubmit={(newItems) =>
                    setItems((state) => [...state, ...newItems])
                }
            />
            <PurchaseSuccessModal
                title={
                    isCreate
                        ? 'Successfully Dispatched'
                        : 'Successfully Updated'
                }
                description={
                    deliveryNoteId
                        ? isCreate
                            ? `Delivery Note '${deliveryNoteId}' has been successfully created and dispatched`
                            : `Delivery Note '${deliveryNoteId}' has been successfully updated`
                        : isCreate
                          ? 'This order has been successfully dispatched'
                          : 'This delivery note has been successfully updated'
                }
                open={openSuccessDialog}
                onClose={() => {
                    setOpenSuccessDialog(false);
                    setDeliveryNoteId('');
                }}
            />
        </>
    );
}
