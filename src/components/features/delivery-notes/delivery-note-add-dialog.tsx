'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog';
import { File, HealthProLogo } from '@/assets/svgs';
import { Plus, Upload } from 'lucide-react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
// import {
//     Pagination,
//     PaginationContent,
//     PaginationEllipsis,
//     PaginationItem,
//     PaginationLink,
//     PaginationNext,
//     PaginationPrevious,
// } from '@/components/ui/pagination';
import {
    DeliveryItem,
    DeliveryNoteAddItemDialog,
} from './delivery-note-add-item-dialog';
import { DeliveryNoteBulkUploadDialog } from './delivery-note-bulk-upload-dialog';
import { useCreateDeliveryNoteMutation } from '@/store/api-slices/moh/programs/uhc/delivery-notes/delivery-notes-api';
import { AlertTriangle } from 'lucide-react';
import PurchaseSuccessModal from '@/components/features/requisition/purchase-success-modal';
import dayjs from 'dayjs';

type PurchaseOrderApi = {
    poId: string;
    approvedBy?: {
        dateSubmitted?: string;
        approvalDate?: string;
        user?: { name?: string; email?: string };
        comments?: string;
    };
    items: {
        itemName: string;
        itemCode: string;
    }[];
    supplier: {
        supplierId: string;
        supplierName: string;
        supplierType: string;
        country: string;
        defaultCurrency?: string | null;
        mobileNo?: string | null;
        emailId?: string | null;
        website?: string | null;
    };
    county: string;
    status: string;
    transactionDate: string;
    requiredBy: string;
    total: number;
    grandTotal: number;
    netTotal: number;
    totalTaxesAndCharges: number;
    currency: string;
    conversionRate: number;
    title: string;
    creation: string;
    docstatus: number;
    totalItems: number;
};

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    purchaseOrder: PurchaseOrderApi;
};

export function DeliveryNoteAddDialog({
    open,
    onOpenChange,
    purchaseOrder,
}: Props) {
    const [itemDialogOpen, setItemDialogOpen] = useState(false);
    const [items, setItems] = useState<DeliveryItem[]>([]);
    const [bulkUploadOpen, setBulkUploadOpen] = useState(false);
    const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
    const [deliveryNoteId, setDeliveryNoteId] = useState<string>('');
    const [editingItemIndex, setEditingItemIndex] = useState<number | null>(
        null,
    );
    const [createDeliveryNote, { isLoading }] = useCreateDeliveryNoteMutation();

    // For demo, generate a placeholder delivery note ID and use today's date
    const deliveryItems = (purchaseOrder?.items || []).map((item: any) => {
        return { itemName: item.itemName, itemCode: item.itemCode };
    });
    const deliveryNoteDate = dayjs().format('DD/MM/YYYY');
    const poNumber = purchaseOrder.poId;
    const poDate = purchaseOrder.creation
        ? dayjs(purchaseOrder.creation).format('DD/MM/YYYY')
        : deliveryNoteDate;
    // Example static addresses (replace with real data if available)
    const fromAddress = {
        name: 'DHA',
        address1: 'P.O Box 00100',
        city: 'Nairobi',
        email: 'Info@dha.co.ke',
    };
    const toAddress = {
        name: purchaseOrder.county || 'County',
        address1: 'P.O Box 56969-00100',
        city: 'Nairobi',
        email: `info@${purchaseOrder.county?.toLowerCase() || 'county'}@go.ke`,
    };

    // Check if any item is incomplete (draft)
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

    // Transform items to API format
    const transformItemsToApiFormat = (items: DeliveryItem[]) => {
        return items.map((item) => ({
            item_code: item.itemCode,
            serial: item.serialNumber || '',
            serial2: item.serial2 || '',
            sim_serial: item.simSerial || '',
            device_type: item.deviceType || '',
            part: item.partNumber || '',
            note: item.description || '',
        }));
    };

    const itemsOrdered = purchaseOrder.totalItems || 0;
    const itemsAdded = items.length;
    const isDraft = checkIsDraft(items) === 1;

    const handleAddItem = (item: DeliveryItem) => {
        if (editingItemIndex !== null) {
            setItems((prev) =>
                prev.map((existingItem, index) =>
                    index === editingItemIndex ? item : existingItem,
                ),
            );
            setEditingItemIndex(null);
        } else {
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

    const handleDispatchToCounty = async () => {
        try {
            const payload = {
                po_id: purchaseOrder.poId,
                is_draft: checkIsDraft(items),
                items: transformItemsToApiFormat(items),
            };
            const response = await createDeliveryNote(payload).unwrap();
            if (response.status === 'success') {
                setDeliveryNoteId(response.data?.delivery_note || '');
                setOpenSuccessDialog(true);
            }
        } catch (error) {
            // TODO: Show error toast
            console.error('Failed to create delivery note:', error);
        }
    };

    return (
        <>
            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent className="max-w-4xl">
                    <DialogHeader>
                        <div className="mb-4 flex justify-center">
                            <HealthProLogo className="h-4 w-20 sm:w-full lg:h-5 xl:h-6" />
                        </div>
                        <div className="mb-2 flex flex-col gap-1">
                            <span className="text-2xl font-bold tracking-tight text-gray-900">
                                DELIVERY NOTE
                            </span>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-700">
                                <span>
                                    Delivery Note ID:{' '}
                                    <span className="font-medium">
                                        {deliveryNoteId}
                                    </span>
                                </span>
                                <span>
                                    Purchase Order Number:{' '}
                                    <span className="cursor-pointer text-primary underline">
                                        {poNumber}
                                    </span>
                                </span>
                                <span className="ml-auto">Date: {poDate}</span>
                            </div>
                        </div>
                    </DialogHeader>
                    <div className="mb-8 space-y-10">
                        {/* Address Section */}
                        <div className="my-4 flex justify-between gap-4">
                            <div>
                                <p className="mb-2 text-[#475467]">From</p>
                                <div className="space-y-1">
                                    <p className="font-semibold">
                                        {purchaseOrder?.supplier?.supplierName}
                                    </p>
                                    <p>{fromAddress.address1}</p>
                                    {/* <p>{fromAddress.city}</p> */}
                                    <p>{fromAddress.email}</p>
                                </div>
                            </div>
                            <div>
                                <p className="mb-2 text-[#475467]">To</p>
                                <div className="space-y-1">
                                    <p className="font-semibold">
                                        {purchaseOrder?.county}
                                    </p>
                                    <p>{toAddress.address1}</p>
                                    {/* <p>{toAddress.city}</p> */}
                                    <p>{toAddress.email}</p>
                                </div>
                            </div>
                        </div>

                        {/* Items Table */}
                        {items.length > 0 ? (
                            <div className="space-y-3">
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
                                        onClick={() => setItemDialogOpen(true)}
                                    >
                                        <Plus /> Add
                                    </Button>
                                </div>
                                <div className="grid overflow-x-auto">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Item Name</TableHead>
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
                                            {items.map((item, index) => (
                                                <TableRow key={index}>
                                                    <TableCell className="whitespace-nowrap">
                                                        {item.itemName}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.serialNumber}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.partNumber}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.description}
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                        <Button
                                                            size="sm"
                                                            variant={'ghost'}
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
                                                            variant={'ghost'}
                                                            className="text-destructive"
                                                            onClick={() =>
                                                                handleRemoveItem(
                                                                    index,
                                                                )
                                                            }
                                                        >
                                                            Remove
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </div>
                        ) : (
                            <div className="my-24 flex flex-col items-center justify-center gap-2">
                                <File className="h-28" />
                                <h2 className="text-lg font-semibold">
                                    No Items Found
                                </h2>
                                <p className="max-w-lg text-center">
                                    Add items manually or bulk upload a list
                                    with all the items using this template.
                                    Kindly ensure the format is in XLS or CSV.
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
                                        onClick={() => setItemDialogOpen(true)}
                                    >
                                        <Plus />
                                        <span>Add</span>
                                    </Button>
                                </div>
                            </div>
                        )}

                        {/* Items Ordered/Added and Warnings */}
                        <div className="w-auto bg-[#F4F5F7] p-4">
                            <h3 className="mb-2 font-semibold">
                                Items Ordered : {itemsOrdered}
                            </h3>
                            <p className="text-[#475467]">
                                Items Added : {items.length}
                            </p>
                        </div>
                        <div>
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
                                            uploaded item quantities to ensure
                                            they do not surpass the originally
                                            requested amounts before proceeding.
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
                                            The total quantity in this Purchase
                                            Order exceeds the available stock.
                                            You may proceed by marking the
                                            delivery as a partial fulfillment.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                        {/* Handover notes */}
                        <div>
                            <h5 className="text-lg font-semibold text-gray-900">
                                Hand-over Notes:
                            </h5>
                            <p className="mt-4 text-gray-600">
                                Serial numbers provided must match the physical
                                items upon receipt; discrepancies must be
                                reported within 48 hours. All items must be
                                inspected for damage upon delivery. Any issues
                                should be documented and reported immediately.
                            </p>
                        </div>
                    </div>
                    <div className="mb-4 flex justify-between gap-4">
                        <Button
                            variant="outline"
                            onClick={() => {
                                onOpenChange(false);
                                setItems([]);
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={handleDispatchToCounty}
                            disabled={
                                itemsAdded > itemsOrdered ||
                                isLoading ||
                                itemsAdded === 0
                            }
                        >
                            {isLoading
                                ? 'Creating...'
                                : isDraft
                                  ? 'Save as Draft'
                                  : itemsAdded < itemsOrdered
                                    ? 'Mark as Partial Fulfillment'
                                    : 'Dispatch to County'}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

            <DeliveryNoteAddItemDialog
                open={itemDialogOpen}
                deliveryItems={deliveryItems}
                onOpenChange={setItemDialogOpen}
                onSubmit={handleAddItem}
                editingItem={
                    editingItemIndex !== null
                        ? items[editingItemIndex]
                        : undefined
                }
            />

            <DeliveryNoteBulkUploadDialog
                open={bulkUploadOpen}
                onOpenChange={setBulkUploadOpen}
                onSubmit={(newItems) =>
                    setItems((state) => [...state, ...newItems])
                }
            />
            <PurchaseSuccessModal
                title={'Successfully Dispatched'}
                description={
                    deliveryNoteId
                        ? `Delivery Note '${deliveryNoteId}' has been successfully created and dispatched`
                        : 'This order has been successfully dispatched'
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
