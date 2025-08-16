'use client';
import React from 'react';
import FacilityLicenseTable from '../_components/licenses-table';
import { Button } from '@/components/ui/button';
import { Filter, Plus } from 'lucide-react';
import { SearchInput } from '@/components/common/search-input';
import { FacilityLicense } from '@/types/types';
import { toast } from 'sonner';

const LicenseViewDialog = React.lazy(
    () => import('../_components/license-view-dialog'),
);
const LicenseRenewalDialog = React.lazy(
    () => import('../_components/license-renew-dialog'),
);
const LicenseInvoiceDialog = React.lazy(
    () => import('../_components/license-invoice-dialog'),
);
const LicensePaymentDialog = React.lazy(
    () => import('../_components/license-payment-dialog'),
);
const NewLicenseDialog = React.lazy(
    () => import('../_components/new-license-dialog'),
);
const LicenseAppealDialog = React.lazy(
    () => import('../_components/license-appeal-dialog'),
);

const DUMMY_DATA: FacilityLicense[] = [
    {
        id: '1',
        number: 'LIC-001',
        type: 'Health Facility License',
        issuedDate: new Date('2023-01-15').toISOString(),
        expiryDate: new Date('2024-01-15').toISOString(),
        status: 'Active',
        fees: '5000',
        attachments: [],
    },
    {
        id: '2',
        number: 'LIC-002',
        type: 'Pharmacy License',
        issuedDate: new Date('2023-02-20').toISOString(),
        expiryDate: new Date('2024-02-20').toISOString(),
        status: 'Active',
        fees: '3000',
        attachments: [],
    },
    {
        id: '3',
        number: 'LIC-003',
        type: 'Laboratory License',
        issuedDate: new Date('2023-03-10').toISOString(),
        expiryDate: new Date('2024-03-10').toISOString(),
        status: 'Expired',
        fees: '4000',
        attachments: [],
    },
    {
        id: '4',
        number: 'LIC-004',
        type: 'Clinical License',
        issuedDate: new Date('2023-04-05').toISOString(),
        expiryDate: new Date('2024-04-05').toISOString(),
        status: 'Active',
        fees: '6000',
        attachments: [],
    },
];

const Page = () => {
    // New license dialog state
    const [openNewLicenseDialog, setOpenNewLicenseDialog] =
        React.useState(false);

    // License details dialog state
    const [openDetailsDialog, setOpenDetailsDialog] = React.useState(false);
    const [dialogData, setDialogData] = React.useState<FacilityLicense>();

    // License renewal dialog state
    const [openRenewalDialog, setOpenRenewalDialog] = React.useState(false);
    const [renewalData, setRenewalData] = React.useState<FacilityLicense>();

    // rejected license appeal dialog state
    const [openAppealDialog, setOpenAppealDialog] = React.useState(false);
    const [openPaymentDialog, setOpenPaymentDialog] = React.useState(false);
    const [openInvoiceDialog, setOpenInvoiceDialog] = React.useState(false);

    const handleView = (licenseId: string) => {
        const license = DUMMY_DATA.find((l) => l.id === licenseId);
        if (license) {
            setDialogData(license);
        }
        setOpenDetailsDialog(true);
    };

    const handleRenew = (licenseId: string) => {
        const license = DUMMY_DATA.find((l) => l.id === licenseId);
        if (license) {
            setRenewalData(license);
            setOpenRenewalDialog(true);
        }
    };

    return (
        <section>
            <h2 className="text-lg font-bold md:hidden">
                Makueni Health Center Licenses
            </h2>
            <div className="flex justify-start gap-2 sm:justify-end">
                <Button onClick={() => setOpenNewLicenseDialog(true)}>
                    <Plus />
                    New Application
                </Button>
                <Button variant={'outline'} className="sm:hidden">
                    <Filter /> Filters
                </Button>
            </div>
            <div className="mt-4 justify-end sm:flex md:justify-between">
                <h2 className="hidden text-lg font-bold md:block">
                    Makueni Health Center Licenses
                </h2>
                <div className="flex-wrap gap-2 sm:flex">
                    <SearchInput className="bg-white md:min-w-96" />
                    <Button variant={'outline'} className="hidden sm:flex">
                        <Filter /> Filters
                    </Button>
                </div>
            </div>
            <div className="mt-6">
                <FacilityLicenseTable data={DUMMY_DATA} onView={handleView} />
            </div>

            <LicenseViewDialog
                openDialog={openDetailsDialog}
                setOpenDialog={setOpenDetailsDialog}
                dialogData={dialogData}
                onRenew={handleRenew}
            />

            <LicenseRenewalDialog
                openDialog={openRenewalDialog}
                setOpenDialog={setOpenRenewalDialog}
                dialogData={renewalData}
                onProceed={() => {
                    setOpenPaymentDialog(true);
                }}
            />

            <LicenseInvoiceDialog
                openDialog={openInvoiceDialog}
                setOpenDialog={setOpenInvoiceDialog}
                onProceed={() => {
                    setOpenInvoiceDialog(false);
                    setOpenPaymentDialog(false);
                    setOpenNewLicenseDialog(false);
                    setOpenRenewalDialog(false);
                    setOpenDetailsDialog(false);
                    toast.success('Request submitted successfully', {
                        description:
                            'Your license application has been submitted successfully.',
                    });
                }}
            />

            <LicensePaymentDialog
                openDialog={openPaymentDialog}
                setOpenDialog={setOpenPaymentDialog}
                onProceed={() => setOpenInvoiceDialog(true)}
            />

            <NewLicenseDialog
                openDialog={openNewLicenseDialog}
                setOpenDialog={setOpenNewLicenseDialog}
                onProceed={() => setOpenPaymentDialog(true)}
            />

            <LicenseAppealDialog
                openDialog={openAppealDialog}
                setOpenDialog={setOpenAppealDialog}
            />
        </section>
    );
};

export default Page;
