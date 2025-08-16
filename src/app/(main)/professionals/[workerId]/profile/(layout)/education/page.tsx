import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BadgeCheck, Plus } from 'lucide-react';

export default function Page() {
    return (
        <div className="space-y-6">
            <Card className="p-2 sm:p-5">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold">Education</h2>
                    <Button size={'sm'}>
                        <Plus />
                        Add Education
                    </Button>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="flex gap-4 rounded-lg border p-4 text-sm">
                        <div className="size-16 rounded-full bg-red-100"></div>
                        <div>
                            <h3 className="font-semibold">
                                University of Nairobi
                            </h3>
                            <p>Bachelor of Science in Nursing</p>
                            <p>Sept 2012 - 2016</p>
                        </div>
                    </div>
                    <div className="flex gap-4 rounded-lg border p-4 text-sm">
                        <div className="size-16 rounded-full bg-red-100"></div>
                        <div>
                            <h3 className="font-semibold">
                                University of Nairobi
                            </h3>
                            <p>Bachelor of Science in Nursing</p>
                            <p>Sept 2012 - 2016</p>
                        </div>
                    </div>
                    <div className="flex gap-4 rounded-lg border p-4 text-sm">
                        <div className="size-16 rounded-full bg-red-100"></div>
                        <div>
                            <h3 className="font-semibold">
                                University of Nairobi
                            </h3>
                            <p>Bachelor of Science in Nursing</p>
                            <p>Sept 2012 - 2016</p>
                        </div>
                    </div>
                </div>
            </Card>
            <Card className="p-2 sm:p-5">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold md:font-bold">
                        Certifications
                    </h2>
                    <Button size={'sm'}>
                        <Plus />
                        Add Certification
                    </Button>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="flex gap-4 rounded-lg border p-4 text-sm">
                        <div className="size-16 rounded-full bg-red-100"></div>
                        <div>
                            <h3 className="text-sm font-semibold text-primary md:text-lg">
                                University of Nairobi
                            </h3>
                            <p>Bachelor of Science in Nursing</p>
                            <p className="mt-1 text-xs text-gray-500">
                                Sept 2012 - 2016
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-4 rounded-lg border p-4 text-sm">
                        <div className="size-16 rounded-full bg-red-100"></div>
                        <div>
                            <h3 className="text-sm font-semibold text-primary md:text-lg">
                                University of Nairobi
                            </h3>
                            <p>Bachelor of Science in Nursing</p>
                            <p className="mt-1 text-xs text-gray-500">
                                Sept 2012 - 2016
                            </p>
                        </div>
                    </div>
                </div>
            </Card>
            <Card className="p-2 sm:p-5">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold md:font-bold">
                        Trainings
                    </h2>
                    <Button size={'sm'}>
                        <Plus />
                        Add Training
                    </Button>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="flex gap-4 rounded-lg border p-4 text-sm">
                        <div>
                            <h3 className="text-lg font-semibold text-primary">
                                University of Nairobi
                            </h3>
                            <p>Bachelor of Science in Nursing</p>
                            <p>Sept 2012 - 2016</p>
                            <p className="mt-2 flex items-center gap-1">
                                Completed <BadgeCheck className="size-4" />
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-4 rounded-lg border p-4 text-sm">
                        <div>
                            <h3 className="text-lg font-semibold text-primary">
                                University of Nairobi
                            </h3>
                            <p>Bachelor of Science in Nursing</p>
                            <p>Sept 2012 - 2016</p>
                            <p className="mt-2 flex items-center gap-1">
                                Completed <BadgeCheck className="size-4" />
                            </p>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
}
