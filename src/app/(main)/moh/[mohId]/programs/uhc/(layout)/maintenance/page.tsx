'use client';
import { useMemo, useState } from 'react';
import FilterTabs from '@/components/common/filter-tabs';
import MaintenanceTable, {
    MaintenanceTypes,
} from '@/components/features/moh/maintenance/maintenance-table';
import { tickets as maintenanceRecords } from './maintenance-records';
import type { Tickets } from './maintenance-records';
import { useSearchParams } from 'next/navigation';

export default function Page() {
    const searchParams = useSearchParams();
    const search = searchParams?.get('search')?.toLowerCase() || '';

    const [activeTab, setActiveTab] = useState<
        'all' | 'pending' | 'in_progress' | 'resolved'
    >('all');

    const records: MaintenanceTypes[] = maintenanceRecords.tickets.map(
        (ticket: Tickets['tickets'][number]) => ({
            id: ticket.id,
            facility: ticket.facility.name,
            deviceName: ticket.device.name,
            modelNumber: ticket.device.modelNumber,
            status: ticket.status,
            reportedDate: ticket.reportedDate,
        }),
    );

    const filteredData = useMemo(() => {
        let filtered = records;

        // Filter by active tab
        if (activeTab !== 'all') {
            if (activeTab === 'pending') {
                filtered = filtered.filter((r) => r.status === 'Pending');
            } else if (activeTab === 'in_progress') {
                filtered = filtered.filter((r) => r.status === 'In Progress');
            } else if (activeTab === 'resolved') {
                filtered = filtered.filter((r) => r.status === 'Resolved');
            }
        }

        // Filter by search query in facility, modelNumber, or deviceName
        if (search) {
            filtered = filtered.filter((r) => {
                return (
                    r.facility.toLowerCase().includes(search) ||
                    r.modelNumber.toLowerCase().includes(search) ||
                    r.deviceName.toLowerCase().includes(search)
                );
            });
        }

        return filtered;
    }, [activeTab, records, search]);

    return (
        <section>
            <h2 className="mb-3 font-bold capitalize text-black">
                Maintenance Ticket Overview
            </h2>
            <FilterTabs
                activeTab={activeTab}
                onTabChange={(val: any) => setActiveTab(val)}
                tabs={[
                    { label: 'All Tickets', value: 'all' },
                    { label: 'Pending', value: 'pending' },
                    { label: 'In Progress', value: 'in_progress' },
                    { label: 'Resolved', value: 'resolved' },
                ]}
            />
            <div className="mt-4">
                <MaintenanceTable data={filteredData} />
            </div>
        </section>
    );
}
