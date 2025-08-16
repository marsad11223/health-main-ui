'use client';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';

export default function Settings() {
    return (
        <>
            <section className="mt-10 rounded-lg bg-white p-6">
                <span className="text-md font-semibold">Preferences</span>
                <div>
                    <div className="mb-2 mt-5 flex w-full flex-row items-center justify-between md:w-1/2">
                        <span className="text-sm font-semibold text-[#344054]">
                            Save my Activity Logs
                        </span>
                        <div>
                            <Switch checked={true} onCheckedChange={() => {}} />
                            <Button className="ml-10 h-10 px-10">
                                Change Language
                            </Button>
                        </div>
                    </div>
                </div>
                <div>
                    <div className="mb-2 mt-5 flex w-full flex-row items-center justify-between md:w-1/2">
                        <span className="text-sm font-semibold text-[#344054]">
                            Date Format
                        </span>
                        <div>
                            <span className="text-sm text-[#4264D0]">
                                M d, YYYY
                            </span>
                            <Button className="ml-10 h-10 px-10">Change</Button>
                        </div>
                    </div>
                </div>
                <div>
                    <div className="mb-2 mt-5 flex w-full flex-row items-center justify-between md:w-1/2">
                        <span className="text-sm font-semibold text-[#344054]">
                            Timezone
                        </span>
                        <div>
                            <span className="text-sm text-[#4264D0]">
                                Nairobi (EAT)
                            </span>
                            <Button className="ml-10 h-10 px-10">Change</Button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
