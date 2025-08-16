'use client';

import SuppliersTable from '../../../dashboard/assets/suppliers/suppliers-table';

export default function FacilityOwnerSuppliers() {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Suppliers Overview</h1>
            </div>
            <SuppliersTable />
        </div>
    );
}
