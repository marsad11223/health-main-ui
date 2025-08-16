'use client';

import { StatusBadge } from '@/components/common/status-badge';
import { Button } from '@/components/ui/button';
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
import { useParams, useRouter } from 'next/navigation';
import React from 'react';
import { tickets } from '../../(layout)/maintenance/maintenance-records';
import { LinkIcon } from '@/assets/svgs';
import { ROUTES } from '@/lib/constants/routes';

const TICKETS = tickets.tickets;

const ReadOnlyInput = ({ label, value }: { label: string; value: string }) => (
    <div className="flex flex-col space-y-1">
        <Label className="text-sm font-medium text-gray-700">{label}</Label>
        <Input value={value} readOnly className="cursor-default" />
    </div>
);

export default function TicketDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const id = Array.isArray(params.id) ? params.id[0] : (params.id as string);

    const ticket = React.useMemo(() => TICKETS.find((t) => t.id === id), [id]);

    if (!ticket) return <p className="p-6">Ticket not found</p>;
    const getVariant = (status: string) => {
        switch (status) {
            case 'Resolved':
                return 'success';
            case 'Pending':
                return 'destructive';
            case 'In Progress':
                return 'primary';
            default:
                return 'success';
        }
    };
    return (
        <div className="container py-4">
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Maintenance Tickets</h1>
                    <p className="font-semibold text-gray-500">
                        View and manage your devices
                    </p>
                </div>
            </div>

            <div className="mt-8 flex flex-col space-y-5 lg:flex-row lg:space-x-5 lg:space-y-0">
                {/* Sidebar */}
                <div className="w-full rounded-xl border bg-white p-6 shadow-custom-sm lg:w-3/12">
                    <div className="flex flex-col space-y-4">
                        <StatusBadge variant={getVariant(ticket.status)}>
                            {ticket.status}
                        </StatusBadge>
                        <hr className="my-5" />
                        <div className="flex items-center gap-4">
                            <div className="size-10 rounded-full bg-red-200" />
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900">
                                    {ticket.facility.name}
                                </h2>
                                <p className="text-sm text-gray-500">
                                    FB03/001
                                </p>
                            </div>
                        </div>
                        <hr className="my-5" />
                        {ticket.status !== 'Resolved' && (
                            <Button
                                size="lg"
                                className="w-3/4 border-[#4264d0] text-[#4264d0]"
                                variant="outline"
                            >
                                <span>Resolve Ticket</span>
                                <LinkIcon />
                            </Button>
                        )}
                    </div>
                </div>

                {/* Details */}
                <div className="ml-auto w-full space-y-6 lg:w-9/12">
                    {/* Facility Details */}
                    <section className="space-y-4 rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div>
                            <h2 className="text-lg font-semibold">
                                Facility Details
                            </h2>
                            <p className="text-sm text-gray-600">
                                Please see below the facility details
                            </p>
                        </div>
                        <div className="grid gap-4 md:grid-cols-2">
                            <ReadOnlyInput
                                label="Name"
                                value={ticket.facility.name}
                            />
                            <ReadOnlyInput
                                label="Facility Type"
                                value={ticket.facility.type}
                            />
                            <ReadOnlyInput
                                label="County"
                                value={ticket.facility.county}
                            />
                            <ReadOnlyInput
                                label="Sub-County"
                                value={ticket.facility.subCounty}
                            />
                            <ReadOnlyInput
                                label="Registration Number"
                                value={ticket.facility.registrationNumber}
                            />
                            <ReadOnlyInput
                                label="Address"
                                value={ticket.facility.address}
                            />
                        </div>
                    </section>

                    {/* Maintenance Details */}
                    <section className="space-y-4 rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div>
                            <h2 className="text-lg font-semibold">
                                Maintenance Details
                            </h2>
                            <p className="text-sm text-gray-600">
                                Please see the details of the maintenance ticket
                                below.
                            </p>
                        </div>
                        <div className="grid gap-4 md:grid-cols-2">
                            <ReadOnlyInput
                                label="Schedule ID"
                                value={`MS00${ticket.id}`}
                            />
                            <ReadOnlyInput
                                label="Device Name"
                                value={ticket.device.name}
                            />
                            <ReadOnlyInput
                                label="Device Type"
                                value={ticket.device.type}
                            />
                            <ReadOnlyInput
                                label="Serial Number"
                                value={ticket.device.serialNumber}
                            />
                            <ReadOnlyInput
                                label="Model Number"
                                value={ticket.device.modelNumber}
                            />
                            <ReadOnlyInput
                                label="Device Brand/Manufacturer"
                                value={ticket.device.brand}
                            />
                            <ReadOnlyInput
                                label="Warranty Period"
                                value={ticket.device.warranty}
                            />
                            <ReadOnlyInput
                                label="Reported Date"
                                value={ticket.reportedDate}
                            />
                            <ReadOnlyInput
                                label="Maintenance Type"
                                value={ticket.maintenanceType}
                            />
                            <ReadOnlyInput
                                label="Frequency"
                                value={ticket.frequency}
                            />
                            <div className="md:col-span-2">
                                <ReadOnlyInput
                                    label="Notes"
                                    value={ticket.notes}
                                />
                            </div>
                        </div>
                    </section>

                    {/* Maintenance History */}
                    <section className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <h2 className="mb-4 text-lg font-semibold">
                            Maintenance History
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-[#EAECF0]">
                            <Table className="[&_td]:border-0 [&_th]:border-0">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Maintenance Type</TableHead>
                                        <TableHead>Notes</TableHead>
                                        <TableHead>Performed By</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {ticket.history.map((h, idx) => (
                                        <TableRow key={idx}>
                                            <TableCell>{h.date}</TableCell>
                                            <TableCell>{h.type}</TableCell>
                                            <TableCell>{h.notes}</TableCell>
                                            <TableCell>
                                                {h.performedBy}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </section>

                    <div className="flex justify-end">
                        <Button
                            variant="outline"
                            onClick={() =>
                                router.push(
                                    ROUTES.moh.dashboard('1').programs.uhc
                                        .maintenance,
                                )
                            }
                        >
                            Cancel
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
