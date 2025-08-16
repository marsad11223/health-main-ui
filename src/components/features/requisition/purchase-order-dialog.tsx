'use client';

import { HealthProLogo } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { useForm, Controller } from 'react-hook-form';
import { useEffect } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { StatusBadge } from '@/components/common/status-badge';
import {
    useAcknowledgePurchaseOrderMutation,
    useGetPurchaseOrderQuery,
} from '@/store/api-slices/moh/programs/uhc/delivery-notes/delivery-notes-api';
import { useState } from 'react';
import { useMemo } from 'react';
import Loader from '@/components/ui/loader';
import { LoaderIcon } from '@/assets/svgs';
import { DeliveryNoteAddDialog } from '../delivery-notes/delivery-note-add-dialog';
const PurchaseOrderSchema = z.object({
    'Purchase Order Number': z.any(),
    Date: z.string().min(1, 'Date is required'),
    'Required By': z.string().min(1, 'Required By is required'),
    Vendor: z.string().min(1, 'Vendor is required'),
    'Acknowledged by': z.any(),
    'Expected Delivery Date': z.string().optional(),
    'Additional Notes': z.string().optional(),
});

type PurchaseOrderFormData = z.infer<typeof PurchaseOrderSchema>;

interface DeliveryNoteDialogProps {
    onClose: () => void;
    open: boolean;
    onSubmit: (data: any) => void;
    id?: number | null | string;
    requisitionsList: any;
    idLoading?: boolean;
}

export function PurchaseOrderDialog({
    onClose,
    open,
    onSubmit,
    id,
    requisitionsList,
    idLoading,
}: DeliveryNoteDialogProps) {
    const handleClose = () => {
        onClose();
    };
    const groupedByDeviceType = requisitionsList?.length
        ? Object.values(
              requisitionsList.reduce(
                  (acc: any, curr: any) => {
                      const type = curr.deviceType;

                      if (!acc[type]) {
                          acc[type] = {
                              deviceType: type,
                              totalQuantity: 0,
                          };
                      }

                      acc[type].totalQuantity += curr.totalQuantity;

                      return acc;
                  },
                  {} as Record<
                      string,
                      { deviceType: string; totalQuantity: number }
                  >,
              ),
          )
        : [];
    const [openDeliveryNoteDialog, setOpenDeliveryNoteDialog] = useState(false);
    const [acknowledgePurchaseOrder, { isLoading: acknowledgePOLoading }] =
        useAcknowledgePurchaseOrderMutation();

    const { data: purchaseOrderData, isLoading } = useGetPurchaseOrderQuery(
        { id: id ? String(id) : '' },
        { skip: !id },
    );
    const purchaseOrderDetails: any = useMemo(
        () => (purchaseOrderData as any)?.data?.data || {},
        [purchaseOrderData],
    );

    const FACILITY_DETAILS: {
        label: keyof PurchaseOrderFormData;
        value: string;
        disabled?: boolean;
        type?: string;
    }[] = [
        {
            label: 'Purchase Order Number',
            value: '',
            disabled: true,
        },
        { label: 'Date', value: '', type: 'date' },
        { label: 'Required By', value: '', type: 'date' },
        { label: 'Vendor', value: '' },
    ];

    const ACKNOWLEDGMENT_FIELDS: {
        label: keyof PurchaseOrderFormData;
        value: string;
        disabled?: boolean;
        type?: string;
    }[] = [
        {
            label: 'Acknowledged by',
            value: '',
            disabled: true,
        },
        { label: 'Expected Delivery Date', value: '' },
        { label: 'Additional Notes', value: '', type: 'textarea' },
    ];

    const {
        control,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<PurchaseOrderFormData>({
        resolver: zodResolver(PurchaseOrderSchema),
    });

    useEffect(() => {
        if (purchaseOrderDetails?.poId) {
            reset({
                'Purchase Order Number': purchaseOrderDetails?.poId || '',
                Date: purchaseOrderDetails?.creation || '',
                'Required By': purchaseOrderDetails?.requiredBy || '',
                Vendor: purchaseOrderDetails?.supplier.supplierName || '',
                'Acknowledged by':
                    purchaseOrderDetails?.approvedBy?.user?.name || '',
                'Expected Delivery Date':
                    purchaseOrderDetails?.transactionDate || '',
                'Additional Notes':
                    purchaseOrderDetails?.approvedBy?.comments || '',
            });
        }
    }, [purchaseOrderDetails, reset]);

    return (
        <>
            <Dialog open={open} onOpenChange={handleClose}>
                <DialogContent className="max-w-4xl">
                    <DialogHeader>
                        <div className="mb-4 flex justify-center">
                            <HealthProLogo className="h-4 w-20 sm:w-full lg:h-5 xl:h-6" />
                        </div>
                        <DialogTitle className="828] flex flex-row items-center justify-between text-2xl">
                            <span> PURCHASE ORDER</span>
                            {!requisitionsList?.length && (
                                <StatusBadge variant={'success'}>
                                    {purchaseOrderDetails?.status}
                                </StatusBadge>
                            )}
                        </DialogTitle>
                    </DialogHeader>

                    <form
                        className="mb-8 space-y-10"
                        onSubmit={handleSubmit(async (data) => {
                            if (id) {
                                // setOpenDeliveryNoteDialog(true);
                                // Handle acknowledge purchase order
                                try {
                                    const payload = {
                                        po_id: id.toString(),
                                        estimated_delivery_date:
                                            data['Expected Delivery Date'] ||
                                            '',
                                        notes: data['Additional Notes'] || '',
                                    };

                                    const response =
                                        await acknowledgePurchaseOrder(
                                            payload,
                                        ).unwrap();

                                    if (response.status === 'success') {
                                        console.log(
                                            'Purchase order acknowledged:',
                                            response.data,
                                        );
                                        onSubmit(data);
                                    }
                                } catch (error) {
                                    console.error(
                                        'Failed to acknowledge purchase order:',
                                        error,
                                    );
                                    // You might want to show an error toast here
                                }
                            } else {
                                // Handle regular form submission
                                onSubmit(data);
                            }
                        })}
                    >
                        <div className="flex items-center justify-between">
                            {!requisitionsList?.length && (
                                <div className="flex text-[#475467]">
                                    <h3 className="mr-2">
                                        Purchase Order Number:
                                    </h3>
                                    <p>{purchaseOrderDetails?.poId}</p>
                                </div>
                            )}
                            <div className="flex text-[#475467]">
                                <h3 className="mr-2">Date:</h3>
                                <p>2024-03-15</p>
                            </div>
                        </div>

                        <section className="space-y-4">
                            {isLoading || acknowledgePOLoading ? (
                                <div className="min-w-[24rem] bg-white p-6">
                                    <Loader visible />
                                </div>
                            ) : (
                                <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-2">
                                    {FACILITY_DETAILS.map((detail) => (
                                        <div
                                            key={detail.label}
                                            className="space-y-2"
                                        >
                                            <Label>{detail.label}</Label>
                                            <Controller
                                                name={detail.label}
                                                control={control}
                                                render={({ field }) => (
                                                    <Input
                                                        {...field}
                                                        value={
                                                            field.value ?? ''
                                                        }
                                                        disabled={
                                                            id
                                                                ? true
                                                                : detail?.disabled
                                                        }
                                                        type={
                                                            detail?.type ||
                                                            'text'
                                                        }
                                                    />
                                                )}
                                            />
                                            {errors[
                                                detail.label as keyof PurchaseOrderFormData
                                            ]?.message && (
                                                <p className="text-sm text-red-500">
                                                    {String(
                                                        errors[
                                                            detail.label as keyof PurchaseOrderFormData
                                                        ]?.message,
                                                    )}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                            <div className="mt-5 flex cursor-pointer flex-col justify-between space-y-6 rounded-xl bg-white">
                                <div className="space-y-2">
                                    <div className="flex w-full justify-between">
                                        <Label>Items Requested</Label>
                                        <Button size={'sm'} disabled>
                                            Export
                                        </Button>
                                    </div>
                                    <Table className="rounded-lg border">
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Item Name</TableHead>
                                                <TableHead>
                                                    Required By
                                                </TableHead>
                                                <TableHead>Quantity</TableHead>
                                                <TableHead>UOM</TableHead>
                                                <TableHead>Rate</TableHead>
                                                <TableHead>Amount</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {requisitionsList?.length ? (
                                                <>
                                                    {groupedByDeviceType?.map(
                                                        (
                                                            item: any,
                                                            ind: number,
                                                        ) => (
                                                            <TableRow key={ind}>
                                                                <TableCell>
                                                                    {
                                                                        item?.deviceType
                                                                    }
                                                                </TableCell>
                                                                <TableCell>
                                                                    {item?.requiredBy ||
                                                                        '2025-07-24'}
                                                                </TableCell>
                                                                <TableCell>
                                                                    {
                                                                        item?.totalQuantity
                                                                    }
                                                                </TableCell>
                                                                <TableCell>
                                                                    {item?.uom ||
                                                                        'Nos'}
                                                                </TableCell>
                                                                <TableCell>
                                                                    Ksh.{' '}
                                                                    {item?.rate ||
                                                                        '0.5'}{' '}
                                                                </TableCell>
                                                                <TableCell>
                                                                    KSH.
                                                                    {item?.amount ||
                                                                        '10,00,000'}
                                                                </TableCell>
                                                            </TableRow>
                                                        ),
                                                    )}
                                                </>
                                            ) : (
                                                <>
                                                    {purchaseOrderDetails?.items?.map(
                                                        (
                                                            item: any,
                                                            ind: number,
                                                        ) => (
                                                            <TableRow key={ind}>
                                                                <TableCell>
                                                                    {
                                                                        item?.itemName
                                                                    }
                                                                </TableCell>
                                                                <TableCell>
                                                                    {
                                                                        item?.requiredBy
                                                                    }
                                                                </TableCell>
                                                                <TableCell>
                                                                    {item?.qty}
                                                                </TableCell>
                                                                <TableCell>
                                                                    {item?.uom}
                                                                </TableCell>
                                                                <TableCell>
                                                                    Ksh.{' '}
                                                                    {item?.rate}
                                                                </TableCell>
                                                                <TableCell>
                                                                    KSH.
                                                                    {
                                                                        item?.amount
                                                                    }
                                                                </TableCell>
                                                            </TableRow>
                                                        ),
                                                    )}
                                                </>
                                            )}
                                        </TableBody>
                                    </Table>
                                </div>
                            </div>
                        </section>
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
                                                {requisitionsList?.length ? (
                                                    <>
                                                        {requisitionsList?.map(
                                                            (
                                                                req: any,
                                                                ind: number,
                                                            ) => (
                                                                <TableRow
                                                                    key={ind}
                                                                >
                                                                    <TableCell>
                                                                        {
                                                                            req?.name
                                                                        }
                                                                    </TableCell>
                                                                    <TableCell>
                                                                        {
                                                                            req?.subcounty
                                                                        }
                                                                    </TableCell>
                                                                    <TableCell>
                                                                        {
                                                                            req?.totalQuantity
                                                                        }
                                                                    </TableCell>
                                                                    <TableCell>
                                                                        {req?.creation
                                                                            ? new Date(
                                                                                  req.creation,
                                                                              ).toLocaleDateString()
                                                                            : ''}
                                                                    </TableCell>
                                                                    <TableCell>
                                                                        <Button
                                                                            size={
                                                                                'sm'
                                                                            }
                                                                            variant={
                                                                                'link'
                                                                            }
                                                                            disabled
                                                                        >
                                                                            View
                                                                        </Button>
                                                                    </TableCell>
                                                                </TableRow>
                                                            ),
                                                        )}
                                                    </>
                                                ) : (
                                                    <>
                                                        {purchaseOrderDetails?.deviceRequisitions?.map(
                                                            (
                                                                req: any,
                                                                ind: number,
                                                            ) => (
                                                                <TableRow
                                                                    key={ind}
                                                                >
                                                                    <TableCell>
                                                                        {
                                                                            req?.requisitionID
                                                                        }
                                                                    </TableCell>
                                                                    <TableCell>
                                                                        {
                                                                            req?.subCounty
                                                                        }
                                                                    </TableCell>
                                                                    <TableCell>
                                                                        {
                                                                            req?.quantity
                                                                        }
                                                                    </TableCell>
                                                                    <TableCell>
                                                                        {req?.dateSubmitted
                                                                            ? new Date(
                                                                                  req.dateSubmitted,
                                                                              ).toLocaleDateString()
                                                                            : ''}
                                                                    </TableCell>
                                                                    <TableCell>
                                                                        <Button
                                                                            size={
                                                                                'sm'
                                                                            }
                                                                            variant={
                                                                                'link'
                                                                            }
                                                                            disabled
                                                                        >
                                                                            View
                                                                        </Button>
                                                                    </TableCell>
                                                                </TableRow>
                                                            ),
                                                        )}
                                                    </>
                                                )}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                        {id && (
                            <>
                                <div>
                                    <p className="my-2 flex text-sm font-semibold text-[#101828] no-underline">
                                        Vendor Acknowledgement
                                    </p>
                                    <p className="mb-4 flex text-sm font-normal text-[#344054] no-underline">
                                        Kindly acknowledge receipt and indicate
                                        expected delivery timelines and any
                                        applicable vendor remarks.
                                    </p>
                                    <div className="mt-1 grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-2">
                                        {ACKNOWLEDGMENT_FIELDS.map((detail) => (
                                            <div
                                                key={detail.label}
                                                className="space-y-2"
                                            >
                                                <Label>{detail.label}</Label>
                                                <Controller
                                                    name={detail.label}
                                                    control={control}
                                                    render={({ field }) => (
                                                        <Input
                                                            {...field}
                                                            value={
                                                                field.value ??
                                                                ''
                                                            }
                                                            disabled={
                                                                detail?.disabled
                                                            }
                                                            type={
                                                                detail?.type ||
                                                                'text'
                                                            }
                                                        />
                                                    )}
                                                />
                                                {errors[
                                                    detail.label as keyof PurchaseOrderFormData
                                                ]?.message && (
                                                    <p className="text-sm text-red-500">
                                                        {String(
                                                            errors[
                                                                detail.label as keyof PurchaseOrderFormData
                                                            ]?.message,
                                                        )}
                                                    </p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <Accordion
                                    type="single"
                                    collapsible
                                    className="w-full"
                                >
                                    <AccordionItem value="item-1">
                                        <AccordionTrigger className="flex text-sm font-semibold text-[#344054] no-underline">
                                            Delivery History
                                        </AccordionTrigger>
                                        <AccordionContent className="">
                                            <span className="text-xs font-normal text-[#667085]">
                                                View all delivery notes linked
                                                to this purchase order
                                            </span>
                                            <div className="mt-3 space-y-2">
                                                <Table className="rounded-lg border">
                                                    <TableHeader>
                                                        <TableRow>
                                                            <TableHead>
                                                                Note ID
                                                            </TableHead>
                                                            <TableHead>
                                                                Total Devices
                                                                Delivered
                                                            </TableHead>
                                                            <TableHead>
                                                                Date Of Dispatch
                                                            </TableHead>
                                                            <TableHead>
                                                                Action
                                                            </TableHead>
                                                        </TableRow>
                                                    </TableHeader>
                                                    <TableBody>
                                                        <TableRow>
                                                            <TableCell>
                                                                #142526
                                                            </TableCell>
                                                            <TableCell>
                                                                12
                                                            </TableCell>
                                                            <TableCell>
                                                                12/04/2025
                                                            </TableCell>

                                                            <TableCell>
                                                                <Button
                                                                    size={'sm'}
                                                                    variant={
                                                                        'link'
                                                                    }
                                                                    onClick={(
                                                                        e,
                                                                    ) => {
                                                                        e.preventDefault();
                                                                        return;
                                                                    }}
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
                            </>
                        )}
                        <div>
                            <p className="my-4 flex text-sm font-semibold text-[#344054] no-underline">
                                General Terms
                            </p>
                            <p className="mb-2 flex text-sm font-normal text-[#344054] no-underline">
                                A signed delivery note and invoice must be
                                submitted upon delivery for proper verification
                                and processing.
                            </p>
                            <p className="font-mornal flex text-sm text-[#344054] no-underline">
                                Any anticipated delays or issues with
                                fulfillment must be formally communicated in
                                writing within two (2) business days of receipt
                                of this order.
                            </p>
                        </div>
                        <div className="mt-8 flex items-center justify-between gap-2">
                            <Button
                                variant={'outline'}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleClose();
                                }}
                                disabled={isLoading || acknowledgePOLoading}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={acknowledgePOLoading}
                            >
                                {acknowledgePOLoading ? (
                                    'Acknowledging...'
                                ) : id ? (
                                    'Acknowledge Receipt'
                                ) : idLoading ? (
                                    <LoaderIcon className="size-5 animate-spin" />
                                ) : (
                                    'Dispatch'
                                )}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
            {/* <DeliveryNoteDialog
                selectedNote={selectedNote}
                onClose={() => setSelectedNote(null)}
                isCreate={true} // Create mode
            /> */}
            {openDeliveryNoteDialog && (
                <DeliveryNoteAddDialog
                    open={openDeliveryNoteDialog}
                    onOpenChange={setOpenDeliveryNoteDialog}
                    purchaseOrder={purchaseOrderDetails}
                />
            )}
        </>
    );
}
