import React from 'react';
import {
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';

const AdditionalFacilityDetails = ({
    facilityType,
    form,
    showEditBtn = false,
}: {
    facilityType: 'public' | 'private';
    form: any;
    showEditBtn?: boolean;
}) => {
    return (
        <div className="rounded-lg border border-gray-200 bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
                <div>
                    <h2 className="mb-1 text-base font-semibold">
                        Additional Facility Details*
                    </h2>
                    <p className="text-xs font-medium text-gray-500">
                        Please provide additional facility’s details below{' '}
                    </p>
                </div>

                {showEditBtn && (
                    <Button size="sm" variant="default" onClick={() => {}}>
                        Edit
                    </Button>
                )}
            </div>
            {facilityType === 'public' ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField
                        control={form.control}
                        name="county"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-gray-800">
                                    County
                                </FormLabel>
                                <FormControl>
                                    <Select
                                        onValueChange={field.onChange}
                                        value={field.value}
                                        defaultValue={field.value}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select County" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {/* Replace with your county options */}
                                            <SelectItem value="nairobi">
                                                Nairobi
                                            </SelectItem>
                                            <SelectItem value="mombasa">
                                                Mombasa
                                            </SelectItem>
                                            <SelectItem value="kisumu">
                                                Kisumu
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="subCounty"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-gray-800">
                                    Sub County
                                </FormLabel>
                                <FormControl>
                                    <Select
                                        onValueChange={field.onChange}
                                        value={field.value}
                                        defaultValue={field.value}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Sub County" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {/* Replace with your sub county options */}
                                            <SelectItem value="westlands">
                                                Westlands
                                            </SelectItem>
                                            <SelectItem value="langata">
                                                Langata
                                            </SelectItem>
                                            <SelectItem value="embakasi">
                                                Embakasi
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField
                        control={form.control}
                        name="regions"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-gray-800">
                                    Region
                                </FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder="Enter Region"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
            )}{' '}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Shared Fields */}
                <FormField
                    control={form.control}
                    name="town"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-gray-800">
                                Town
                            </FormLabel>
                            <FormControl>
                                <Input placeholder="Enter Town" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="postalAddress"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-gray-800">
                                Postal Address
                            </FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="Enter Postal Address"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="physicalAddress"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-gray-800">
                                Physical Address
                            </FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="Enter Physical Address"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="facilityAgent"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-gray-800">
                                Facility Agent
                            </FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="Enter Facility Agent"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="applicantName"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-gray-800">
                                Applicant Name
                            </FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="Enter Applicant Name"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="applicantId"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-gray-800">
                                Applicant ID
                            </FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="Enter Applicant ID"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="userPhone"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-gray-800">
                                User Phone
                            </FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="Enter User Phone"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="userEmail"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-gray-800">
                                User Email
                            </FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="Enter User Email"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="last_modified"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-gray-800">
                                Last Modified
                            </FormLabel>
                            <FormControl>
                                <Input placeholder="18 july" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="BedCapacity"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-gray-800">
                                Bed Capacity
                            </FormLabel>
                            <FormControl>
                                <Input
                                    type="number"
                                    placeholder="Enter Bed Capacity"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
        </div>
    );
};

export default AdditionalFacilityDetails;
