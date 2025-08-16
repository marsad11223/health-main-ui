'use client';
import { useEffect, useMemo, useState } from 'react';
import DashboardStatsCard from '@/components/features/dashboard/home/dashboard-stats-card';
import { Button } from '@/components/ui/button';
import { File } from '@/assets/svgs';
import { Plus, Upload } from 'lucide-react';
import { MOH_DB } from '@/data/moh.db';
import { DevicesTable } from '@/components/features/devices/devices-table';
import { eventBus } from '@/app/utils/event-bus';
import DeviceAddDialog from '@/components/features/devices/device-add-dialog';

const TABS = [
    'All Devices',
    'Assigned Devices',
    'Pending Assignment',
    'Under Maintenance',
    'Decommissioned Devices',
];

const Page = () => {
    const [currentTab, setCurrentTab] = useState(TABS[0]);
    const [addDialogOpen, setAddDialogOpen] = useState(false);

    useEffect(() => {
        const handleOpenDialog = () => {
            setAddDialogOpen(true);
        };

        eventBus.listen('addDevice', handleOpenDialog);

        return () => {
            eventBus.remove('addDevice', handleOpenDialog);
        };
    }, []);

    const devices = useMemo(() => {
        if (currentTab === TABS[0]) {
            return MOH_DB.devices;
        }
        return MOH_DB.devices.filter((device) => {
            return (
                device.status?.toLowerCase() ===
                currentTab.split(' ')[0].toLowerCase()
            );
        });
    }, [currentTab]);

    const stats = useMemo(() => {
        return {
            total: MOH_DB.devices.length,
            assigned: MOH_DB.devices.filter((d) => d.status === 'Assigned')
                .length,
            maintenance: MOH_DB.devices.filter(
                (d) => d.status === 'Under Maintenance',
            ).length,
        };
    }, []);

    return (
        <div className="space-y-5">
            <section className="grid grid-cols-1 gap-6 pt-8 sm:grid-cols-2 md:grid-cols-3">
                <DashboardStatsCard
                    title="Total Devices"
                    value={stats.total.toString()}
                />
                <DashboardStatsCard
                    title="Assigned Devices"
                    value={stats.assigned.toString()}
                />
                <DashboardStatsCard
                    title="Under Maintenance"
                    value={stats.maintenance.toString()}
                />
            </section>

            <div className="flex w-min overflow-hidden rounded-lg border bg-white">
                {TABS.map((tab) => (
                    <Button
                        key={tab}
                        className="rounded-none"
                        variant={currentTab === tab ? 'default' : 'ghost'}
                        onClick={() => setCurrentTab(tab)}
                    >
                        {tab}
                    </Button>
                ))}
            </div>

            <h3 className="text-lg font-bold text-gray-900">{currentTab}</h3>

            <div>
                {devices.length === 0 ? (
                    <div className="my-24 flex flex-col items-center justify-center gap-2">
                        <File className="h-28" />
                        <h2 className="text-lg font-semibold">
                            No Devices Found
                        </h2>
                        <p className="max-w-96 text-center text-gray-600">
                            All devices will be displayed here.
                        </p>
                        <div className="mt-8 flex items-center gap-2">
                            <Button onClick={() => {}} variant={'outline'}>
                                <Upload />
                                <span>Bulk Upload</span>
                            </Button>
                            <Button
                                onClick={() => eventBus.dispatch('addDevice')}
                            >
                                <Plus />
                                <span>Add</span>
                            </Button>
                        </div>
                    </div>
                ) : (
                    <DevicesTable data={devices} />
                )}
            </div>

            <DeviceAddDialog
                openDialog={addDialogOpen}
                setOpenDialog={setAddDialogOpen}
            />
        </div>
    );
};

export default Page;
