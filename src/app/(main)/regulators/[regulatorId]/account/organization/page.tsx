'use client';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Pencil } from 'lucide-react';
import { ProfileDialog } from './(components)/profile-dialog';
import { useState } from 'react';
import { useGetOrgProfileQuery } from '@/store/api-slices/regulators/org-profile-api';

export default function Page() {
    const [dialogOpen, setDialogOpen] = useState<boolean>(false);

    const { data: organization } = useGetOrgProfileQuery({});

    const orgBio = organization?.data;

    return (
        <div className="container pt-4 md:pt-10">
            <div>
                <h1 className="text-2xl font-bold">
                    Organization Profile Overview
                </h1>
                <p className="font-semibold text-gray-500">
                    You can update your organizational bio details here
                </p>
            </div>

            <div className="mx-auto mt-20 max-w-5xl">
                <div className="mt-2 rounded-xl border bg-white p-6">
                    <div className="flex items-center gap-8">
                        <div className="relative size-24 rounded-full border-2 border-gray-800 bg-white shadow">
                            <button className="absolute bottom-0 right-0 rounded-full bg-gray-800 p-1.5 text-white">
                                <Pencil className="size-3"></Pencil>
                            </button>
                        </div>

                        <div>
                            <Label>Name of Organization</Label>
                            <Input
                                className="w-96 bg-white"
                                placeholder="Organization Name"
                                value={orgBio?.organizationName}
                                disabled
                            />
                        </div>
                    </div>
                    <div className="mt-8">
                        <Label>Physical Address</Label>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-4 rounded-xl border p-6">
                            <div>
                                <Label>City</Label>
                                <Input
                                    className="bg-white"
                                    placeholder="Nairobi"
                                    value={orgBio?.city}
                                    disabled
                                />
                            </div>
                            <div>
                                <Label>Street Address</Label>
                                <Input
                                    className="bg-white"
                                    placeholder="123 Street"
                                    value={orgBio?.streetAddress}
                                    disabled
                                />
                            </div>
                            <div>
                                <Label>Postal Address</Label>
                                <Input
                                    className="bg-white"
                                    placeholder="12345"
                                    value={orgBio?.postalAddress}
                                    disabled
                                />
                            </div>
                            <div>
                                <Label>Postal Code</Label>
                                <Input
                                    className="bg-white"
                                    placeholder="00100"
                                    value={orgBio?.postalCode}
                                    disabled
                                />
                            </div>
                        </div>
                    </div>
                    <div className="mt-8">
                        <Label>Contact Information</Label>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-4 rounded-xl border p-6">
                            <div>
                                <Label>Phone Number</Label>
                                <Input
                                    className="bg-white"
                                    placeholder="Phone"
                                    value={orgBio?.phone}
                                    disabled
                                />
                            </div>
                            <div>
                                <Label>Email</Label>
                                <Input
                                    className="bg-white"
                                    placeholder="Email"
                                    value={orgBio?.email}
                                    disabled
                                />
                            </div>
                            <div>
                                <Label>Website</Label>
                                <Input
                                    className="bg-white"
                                    placeholder="Website"
                                    value={orgBio?.website}
                                    disabled
                                />
                            </div>
                        </div>
                    </div>
                    <div className="mt-8">
                        <Label>Leadership Contact Information</Label>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-4 rounded-xl border p-6">
                            <div>
                                <Label>Director&apos;s Name</Label>
                                <Input
                                    className="bg-white"
                                    placeholder="John Doe"
                                    value={orgBio?.directorName}
                                    disabled
                                />
                            </div>
                            <div>
                                <Label>Director&apos;s Email</Label>
                                <Input
                                    className="bg-white"
                                    placeholder="john@example.com"
                                    value={orgBio?.directorEmail}
                                    disabled
                                />
                            </div>
                            <div>
                                <Label>Director&apos;s Number</Label>
                                <Input
                                    className="bg-white"
                                    placeholder="0712345678"
                                    value={orgBio?.directorName}
                                    disabled
                                />
                            </div>
                        </div>
                    </div>
                    <div className="mt-8">
                        <Label>Legal Entity Info</Label>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-4 rounded-xl border p-6">
                            <div>
                                <Label>Registration Number</Label>
                                <Input
                                    className="bg-white"
                                    placeholder="123456"
                                    value={orgBio?.registrationNumber}
                                    disabled
                                />
                            </div>
                            <div>
                                <Label>KRA PIN</Label>
                                <Input
                                    className="bg-white"
                                    placeholder="KRA123456"
                                    value={orgBio?.kraPin}
                                    disabled
                                />
                            </div>
                        </div>
                    </div>
                    <div className="mt-8">
                        <h2 className="text-xl font-bold">
                            Portal Admin Details
                        </h2>
                        <Label>Overview of my assigned roles</Label>
                        <div className="mt-2 rounded-xl border p-6">
                            <ul className="flex flex-col gap-1 text-sm">
                                <li>
                                    <span className="font-semibold">
                                        Full Name:{' '}
                                    </span>
                                    <span>Administrator</span>
                                </li>
                                <li>
                                    <span className="font-semibold">
                                        Designation:{' '}
                                    </span>
                                    <span>Reviewer/Editor</span>
                                </li>
                                <li>
                                    <span className="font-semibold">
                                        Email Address:{' '}
                                    </span>
                                    <span>john@example.com</span>
                                </li>
                                <li>
                                    <span className="font-semibold">
                                        Phone Number:{' '}
                                    </span>
                                    <span>+254 712 345 678</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <Separator className="my-6" />
                <div className="flex justify-end">
                    <Button onClick={() => setDialogOpen(true)}>
                        <Pencil />
                        <span>Edit</span>
                    </Button>
                </div>
            </div>

            <ProfileDialog
                defaultData={orgBio}
                open={dialogOpen}
                onOpenChange={setDialogOpen}
            />
        </div>
    );
}
