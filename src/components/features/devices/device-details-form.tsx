'use client';
import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useGetDeviceDetailsQuery } from '@/store/api-slices/moh/programs/uhc/devices/devices-api';
import { Input } from '@/components/ui/input';
import Loader from '@/components/ui/loader';
import { Button } from '@/components/ui/button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
} from '@/components/ui/form';

const deviceSchema = z.object({
    facilityName: z.string().min(1, 'Facility name is required'),
    facilityType: z.string().min(1, 'Facility type is required'),
    county: z.string().min(1, 'County is required'),
    subCounty: z.string().min(1, 'Sub-county is required'),
    registrationNumber: z.string().min(1, 'Registration number is required'),
    address: z.string().min(1, 'Address is required'),
    deviceName: z.string().min(1, 'Device name is required'),
    deviceType: z.string().min(1, 'Device type is required'),
    manufacturer: z.string().min(1, 'Manufacturer is required'),
    modelNumber: z.string().min(1, 'Model number is required'),
    operatingSystem: z.string().min(1, 'Operating system is required'),
    storageCapacity: z.string().min(1, 'Storage capacity is required'),
    ram: z.string().min(1, 'RAM is required'),
    color: z.string().min(1, 'Color is required'),
    availableQuantity: z.number().min(0, 'Quantity must be 0 or greater'),
    warrantyPeriod: z.string().min(1, 'Warranty period is required'),
    dateOfPurchase: z.string().min(1, 'Purchase date is required'),
    purchasePrice: z.number().min(0, 'Price must be 0 or greater'),
    maintenanceSchedule: z.object({
        type: z.string().min(1, 'Maintenance type is required'),
        frequency: z.string().min(1, 'Frequency is required'),
        notificationReminder: z
            .string()
            .min(1, 'Notification reminder is required'),
        notes: z.string().optional(),
    }),
    depreciation: z.object({
        rate: z.number().min(0, 'Rate must be 0 or greater'),
        lifespan: z.number().min(1, 'Lifespan must be at least 1 year'),
        salvageValue: z.number().min(0, 'Salvage value must be 0 or greater'),
    }),
});

type DeviceFormData = z.infer<typeof deviceSchema>;

export default function DeviceDetailsForm() {
    const router = useRouter();
    const params = useParams();
    const { data: deviceDetails, isLoading } = useGetDeviceDetailsQuery({
        id: String(params.deviceId),
    });

    const form = useForm<DeviceFormData>({
        resolver: zodResolver(deviceSchema),
    });

    const device = deviceDetails?.data?.[0];

    // Pre-fill form values when device data is loaded
    React.useEffect(() => {
        if (device) {
            Object.entries(device).forEach(([key, value]) => {
                if (
                    value !== undefined &&
                    key in deviceSchema.shape &&
                    typeof value !== 'boolean'
                ) {
                    form.setValue(
                        key as keyof DeviceFormData,
                        value as DeviceFormData[keyof DeviceFormData],
                    );
                }
            });
        }
    }, [device, form]);

    if (isLoading || !device) {
        return <Loader variant="bounce" visible />;
    }

    return (
        <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
            <Form {...form}>
                <div className="space-y-6">
                    {/* Facility Details Section */}
                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Facility Details
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                Please see below the facility&apos;s details
                            </span>
                        </div>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <FormField
                                control={form.control}
                                name="facilityName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Name</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="facilityType"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Facility Type</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="county"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>County</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="subCounty"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Sub-County</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="registrationNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Registration Number
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="address"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Address</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>

                    {/* Device Details Section */}
                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Device Details
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                Please see below the device details
                            </span>
                        </div>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <FormField
                                control={form.control}
                                name="deviceName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Device Name</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="deviceType"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Device Type</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="manufacturer"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Manufacturer</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="modelNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Model Number</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="operatingSystem"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Operating System</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="storageCapacity"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Storage Capacity</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="ram"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>RAM</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="color"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Color</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="availableQuantity"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Available Quantity
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                type="number"
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="warrantyPeriod"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Warranty Period</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="dateOfPurchase"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Date of Purchase</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                type="date"
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="purchasePrice"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Purchase Price</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                type="number"
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>

                    {/* Maintenance Schedule Section */}
                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Maintenance Schedule
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                Please see below the maintenance schedule
                            </span>
                        </div>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <FormField
                                control={form.control}
                                name="maintenanceSchedule.type"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Maintenance Type</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="maintenanceSchedule.frequency"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Frequency</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="maintenanceSchedule.notificationReminder"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Notification Reminder
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="maintenanceSchedule.notes"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Notes</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>

                    {/* Depreciation Rates Section */}
                    <div className="rounded-xl border bg-white p-6 shadow-custom-sm">
                        <div className="mb-8 flex flex-col">
                            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px]">
                                Configured Depreciation Rates
                            </span>
                            <span className="font-inter text-left text-sm font-normal leading-5 text-[#475467]">
                                Please see below the configured depreciation
                                rates
                            </span>
                        </div>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            <FormField
                                control={form.control}
                                name="depreciation.rate"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Depreciation Rate (% per Year)
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                type="number"
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="depreciation.lifespan"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Lifespan (Years)</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                type="number"
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="depreciation.salvageValue"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>
                                            Salvage Value (KSh)
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                type="number"
                                                readOnly
                                                className="bg-gray-50"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>

                    <hr className="my-6 border-gray-200" />

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => router.back()}>
                            Back
                        </Button>
                    </div>
                </div>
            </Form>
        </div>
    );
}
