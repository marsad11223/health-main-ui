'use client';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Pencil } from 'lucide-react';
import { ProfileDialog } from './(components)/profile-dialog';
import { useState } from 'react';

export default function Page() {
    const [dialogOpen, setDialogOpen] = useState<boolean>(false);

    return (
        <div className="container pt-4 md:pt-10">
            <div>
                <h1 className="text-2xl font-bold">My Profile Overview</h1>
                <p className="font-semibold text-gray-500">
                    You can update your personal bio details here
                </p>
            </div>

            <div className="mx-auto mt-20 max-w-5xl">
                <div>
                    <Label>Personal Information</Label>
                    <div className="mt-2 rounded-xl border p-6">
                        <div>
                            <div className="relative size-24 rounded-full border-2 border-gray-800 bg-white shadow">
                                <button className="absolute bottom-0 right-0 rounded-full bg-gray-800 p-1.5 text-white">
                                    <Pencil className="size-3"></Pencil>
                                </button>
                            </div>
                        </div>
                        <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4">
                            <div>
                                <Label>First Name of Regulator</Label>
                                <Input
                                    className="bg-white"
                                    placeholder="First Name"
                                    disabled
                                />
                            </div>
                            <div>
                                <Label>Last Name of Regulator</Label>
                                <Input
                                    className="bg-white"
                                    placeholder="Last Name"
                                    disabled
                                />
                            </div>
                            <div>
                                <Label>Phone Number</Label>
                                <Input
                                    className="bg-white"
                                    placeholder="Phone"
                                    disabled
                                />
                            </div>
                            <div>
                                <Label>Email</Label>
                                <Input
                                    className="bg-white"
                                    placeholder="Email"
                                    disabled
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                    <h2 className="text-xl font-bold">My Roles</h2>
                    <Label>Overview of my assigned roles</Label>
                    <div className="mt-2 rounded-xl border p-6">
                        <ul className="flex flex-col gap-1 text-sm">
                            <li>
                                <span className="font-semibold">Role: </span>
                                <span>Administrator</span>
                            </li>
                            <li>
                                <span className="font-semibold">
                                    Function:{' '}
                                </span>
                                <span>Reviewer/Editor</span>
                            </li>
                            <li>
                                <span className="font-semibold">
                                    Permissions:{' '}
                                </span>
                                <span>
                                    Approve/Review Licenses for Health
                                    Professionals, Health Facilities, CPD
                                    Providers and Education Facilities{' '}
                                </span>
                            </li>
                        </ul>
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

            <ProfileDialog open={dialogOpen} onOpenChange={setDialogOpen} />
        </div>
    );
}
