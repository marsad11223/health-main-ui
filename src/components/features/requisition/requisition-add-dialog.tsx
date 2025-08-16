import DashboardStatsCard from '@/components/features/dashboard/home/dashboard-stats-card';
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
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import {
    FacilityRequisitionAddItemDialog,
    FacilityRequisitionItem,
} from './facility-requisition-add-item-dialog';
import { DatePicker } from '@/components/ui/date-picker';
import {
    useCreateRequisitionsMutation,
    useGetDeviceNamesQuery,
} from '@/store/api-slices/facility/requisitions/api';
import { toast } from 'sonner';

type Props = {
    openDialog: boolean;
    setOpenDialog: (open: boolean) => void;
    dialogData?: any;
};

const FACILITY_DETAILS = [
    { label: 'Name', value: 'Health Center A' },
    { label: 'Administrator', value: 'Dr. James' },
    { label: 'Facility Type', value: 'Health Center' },
    { label: 'Address', value: 'Nairobi' },
    { label: 'Registration Number', value: 'P14/3383/001' },
    { label: 'Phone Number', value: '0712345678' },
    { label: 'KEPH Level', value: 'Level 3' },
    { label: 'MFL Code', value: '11281' },
];

const REQUISITION_DETAILS = [
    { label: 'Name of Requester', value: 'Jane Doe' },
    { label: 'Designation', value: 'Admin' },
];

export default function RequisitionAddDialog({
    openDialog,
    setOpenDialog,
}: Props) {
    const [openAddDialog, setOpenAddDialog] = useState(false);
    const [requisitionItems, setRequisitionItems] = useState<
        FacilityRequisitionItem[]
    >([]);
    const [additionalNotes, setAdditionalNotes] = useState('');
    const [, setRequisitionDate] = useState<Date | null>(null);
    const [itemName, setItemName] = useState('');

    const [createRequisition, { isLoading }] = useCreateRequisitionsMutation();
    const { data: deviceNames } = useGetDeviceNamesQuery();

    const onSubmit = async () => {
        try {
            //             {
            //   "county": "Nairobi",
            //   "subcounty": "Westlands",
            //   "health_facility": "FID-47-118374-5",
            //   "requested_by": "said@kns.co.ke",
            //   "date_of_requisition":"2025-07-20",
            //   "requisition_number":"REQ-1753216248430",
            //   "device_type": "Tablet",
            //   "total_health_care_workers":10,
            //   "total_support_staff":10,
            //   "total_service_points":7,
            //   "service_point_breakdown": [
            //     {
            //       "service_point": "Reception",
            //       "quantity_required": 4
            //     },
            //     {
            //       "service_point": "MCH",
            //       "quantity_required": 1
            //     }
            //   ],
            //   "total_quantity": 8,
            //   "justification": "Current tablets are outdated and affecting service delivery"
            // }
            await createRequisition({
                county: 'Nairobi',
                subcounty: 'Westlands',
                date_of_requisition: new Date().toISOString(),
                requisition_number: `REQ-${Date.now()}`,
                health_facility: 'FID-47-118374-6',
                requested_by: 'said@kns.co.ke',
                device_type: itemName,
                total_health_care_workers: 10,
                total_support_staff: 10,
                justification: additionalNotes,
                total_service_points: 7,
                service_point_breakdown: requisitionItems.map((item) => ({
                    service_point: item.serviceDeliveryPoint,
                    quantity_required: item.quantity,
                })),
                total_quantity: requisitionItems.reduce(
                    (total, item) => total + item.quantity,
                    0,
                ),
            }).unwrap();
            setOpenDialog(false);
            toast.success('Requisition created successfully');
        } catch (error) {
            console.error('Error creating requisition:', error);
        }
    };

    return (
        <>
            <Dialog open={openDialog} onOpenChange={setOpenDialog}>
                <DialogContent className="max-w-5xl">
                    <DialogHeader>
                        <DialogTitle>Facility Overview</DialogTitle>
                        <DialogDescription>
                            Overview of key details of the facility
                        </DialogDescription>
                    </DialogHeader>

                    {/* Body */}
                    <div>
                        <section className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                            <DashboardStatsCard
                                title="Number of Health Workers"
                                value={'0'}
                            />
                            <DashboardStatsCard
                                title="Number of Service Points"
                                value={'0'}
                            />
                            <DashboardStatsCard
                                title="Number of Stations"
                                value={'0'}
                            />
                        </section>
                        <section className="space-y-4">
                            <div className="mt-5 flex cursor-pointer flex-col justify-between rounded-xl bg-white p-6">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Facility Details
                                </h3>
                                <p className="text-sm text-gray-500">
                                    See facility details below.
                                </p>
                                <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-2">
                                    {FACILITY_DETAILS.map((detail) => (
                                        <div
                                            key={detail.label}
                                            className="space-y-2"
                                        >
                                            <Label className="text-gray-500">
                                                {detail.label}
                                            </Label>
                                            <Input
                                                value={detail.value}
                                                disabled
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-5 flex cursor-pointer flex-col justify-between space-y-6 rounded-xl bg-white p-6">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Requisitions Details
                                    </h3>
                                    <p className="text-sm text-gray-500">
                                        Kindly see below all details pertaining
                                        to this requisition
                                    </p>
                                </div>
                                <div className="grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-2">
                                    {REQUISITION_DETAILS.map((detail) => (
                                        <div
                                            key={detail.label}
                                            className="space-y-2"
                                        >
                                            <Label className="text-gray-500">
                                                {detail.label}
                                            </Label>
                                            <Input
                                                value={detail.value}
                                                disabled
                                            />
                                        </div>
                                    ))}
                                    <div className="space-y-2">
                                        <Label>Date of Requisition</Label>
                                        {/* <Input type="date" /> */}
                                        <DatePicker
                                            id="requisition-type"
                                            className="w-full justify-between"
                                            onChange={(date) =>
                                                setRequisitionDate(date ?? null)
                                            }
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Item Name</Label>
                                        <Select onValueChange={setItemName}>
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Item Name" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {deviceNames?.data?.data?.map(
                                                    (device) => (
                                                        <SelectItem
                                                            key={device}
                                                            value={device}
                                                        >
                                                            {device}
                                                        </SelectItem>
                                                    ),
                                                )}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Label>Add Unit Request</Label>
                                        <Button
                                            size={'sm'}
                                            onClick={() =>
                                                setOpenAddDialog(true)
                                            }
                                        >
                                            Add <Plus />
                                        </Button>
                                    </div>
                                    <Table className="rounded-lg border">
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>
                                                    Service Delivery Point
                                                </TableHead>
                                                <TableHead>
                                                    Number Of Stations
                                                </TableHead>
                                                <TableHead>
                                                    Requested Devices
                                                </TableHead>
                                                <TableHead>
                                                    Devices At Hand
                                                </TableHead>
                                                <TableHead className="text-center">
                                                    Action
                                                </TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {requisitionItems.map(
                                                (item, index) => (
                                                    <TableRow key={index}>
                                                        <TableCell>
                                                            {
                                                                item.serviceDeliveryPoint
                                                            }
                                                        </TableCell>
                                                        <TableCell>
                                                            {
                                                                item.numberOfStations
                                                            }
                                                        </TableCell>
                                                        <TableCell>
                                                            {item.quantity}
                                                        </TableCell>
                                                        <TableCell>
                                                            {
                                                                item.currentStockLevel
                                                            }
                                                        </TableCell>
                                                        <TableCell>
                                                            <Button
                                                                size={'sm'}
                                                                variant={
                                                                    'ghost'
                                                                }
                                                                className="text-destructive"
                                                                onClick={() =>
                                                                    setRequisitionItems(
                                                                        (
                                                                            prevItems,
                                                                        ) =>
                                                                            prevItems.filter(
                                                                                (
                                                                                    _,
                                                                                    i,
                                                                                ) =>
                                                                                    i !==
                                                                                    index,
                                                                            ),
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
                                </div>

                                <div className="space-y-2">
                                    <Label>Additional Notes</Label>
                                    <Textarea
                                        placeholder="Type here..."
                                        onChange={(e) =>
                                            setAdditionalNotes(e.target.value)
                                        }
                                    />
                                </div>

                                {/* <div>
                                    <div>
                                        <h2 className="text-lg font-semibold text-gray-900">
                                            Upload Justification Documents
                                        </h2>
                                        <p className="text-sm text-gray-600">
                                            Please upload all relevant
                                            documents, that would support this
                                            requisition.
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
                                                    Selected file:{' '}
                                                    {selectedFile.name}
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <button
                                                    className="font-semibold text-primary"
                                                    onClick={() =>
                                                        fileInputRef.current?.click()
                                                    }
                                                >
                                                    Click to Upload
                                                </button>{' '}
                                                <p>or Drag and Drop</p>
                                            </>
                                        )}
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            className="hidden"
                                            multiple={false}
                                            onChange={(e) => {
                                                const file =
                                                    e.target.files?.[0];
                                                setSelectedFile(file || null);
                                            }}
                                        />
                                    </div>
                                </div> */}
                            </div>
                            <div className="mt-5 flex cursor-pointer flex-col justify-between rounded-xl bg-white p-6">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Service Points
                                </h3>
                                <p className="text-sm text-gray-500">
                                    See all the service points associated with
                                    this requisition.
                                </p>

                                <Table className="border">
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>
                                                Service Point Name
                                            </TableHead>
                                            <TableHead>Department</TableHead>
                                            <TableHead>Shift</TableHead>
                                            <TableHead>
                                                Number of Stations
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell>
                                                Maternity Unit
                                            </TableCell>
                                            <TableCell>Gynecology</TableCell>
                                            <TableCell>2</TableCell>
                                            <TableCell>2</TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </div>
                        </section>
                        <div className="mb-4 mt-8 flex items-center justify-between gap-2">
                            <Button
                                onClick={() => setOpenDialog(false)}
                                variant={'outline'}
                            >
                                Cancel
                            </Button>
                            <Button onClick={onSubmit}>
                                {isLoading ? 'Loading...' : 'Submit'}
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            <FacilityRequisitionAddItemDialog
                open={openAddDialog}
                onOpenChange={setOpenAddDialog}
                onSubmit={(item) => {
                    setRequisitionItems((prevItems) => [...prevItems, item]);
                }}
            />
        </>
    );
}
