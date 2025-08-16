'use client';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Plus } from 'lucide-react';
import { Suspense, useState } from 'react';
import { RegulatorsSettingsSchema } from '@/lib/constants/schema';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { useSearchParams } from 'next/navigation';
import ConfirmDiaLog from '@/components/common/confirm-dialog';
import {
    useCreateLicenseMutation,
    useDeleteLicenseMutation,
    useGetLicencesQuery,
    useGetSingleLicenseMutation,
    useUpdateRegulatorLicencesMutation,
} from '@/store/api-slices/regulators/setting-api';
import RegulatorsTable from './Regulator-settings-table';
import ModalContent from './ModalContent';
import { SearchInput } from '@/components/common/search-input';

const TABS_AND_LABELS = [
    'Health Professionals Licenses',
    'Health Facility Licenses',
    'Education Facility Licenses',
    'CPD Providers',
];

const MODAL_CONTENT = [
    {
        heading: 'Professional License Type',
        inputs: [
            {
                id: 'licenseName',
                label: 'License Name',
                placeholder: 'Enter license name',
                type: 'text',
                registerName: 'licenseName',
                options: [],
            },
            {
                id: 'selectCader',
                label: 'Select Cader',
                placeholder: 'Select cader',
                type: 'multi-select', // For custom dropdown
                options: ['Doctor', 'Dentist'], // Example options
                registerName: 'selectCader',
            },
            {
                id: 'description',
                label: 'Description',
                placeholder: 'Enter description',
                type: 'textarea',
                registerName: 'description',
                options: [],
            },
            {
                id: 'qualification',
                label: 'Set Qualification',
                placeholder: 'Enter qualification',
                type: 'text',
                registerName: 'qualification',
                options: [],
            },
            {
                id: 'duration',
                label: 'Set Duration',
                placeholder: 'Enter duration',
                type: 'select' as const,
                options: ['12 Months', '24 Months', '36 Months'],
                registerName: 'duration',
            },
            {
                id: 'durationType',
                label: 'Duration Type',
                placeholder: 'Select duration type',
                type: 'select',
                options: ['Calendar Year', 'Flexible'],
                registerName: 'durationType',
            },
            {
                id: 'licenseFees',
                label: 'Set License Fees',
                placeholder: 'Enter license fees',
                type: 'number',
                registerName: 'licenseFees',
                options: [],
            },
            {
                id: 'renewable',
                label: 'Renewable',
                placeholder: '', // Add placeholder to match the expected type
                type: 'toggle' as const, // For a toggle input
                registerName: 'renewable',
                options: [],
            },
        ],
    },
    {
        heading: 'Facility License Type',
        inputs: [
            {
                id: 'licenseName',
                label: 'License Name',
                placeholder: 'Enter license name',
                type: 'text',
                registerName: 'licenseName',
                options: [],
            },
            {
                id: 'facilitylevel',
                label: 'Facility Level',
                placeholder: 'Facility',
                type: 'select', // For custom dropdown
                options: ['level 1', 'level 2', 'level 3'], // Example options
                registerName: 'facilitylevel',
            },
            {
                id: 'description',
                label: 'Description',
                placeholder: 'Enter description',
                type: 'textarea',
                registerName: 'description',
                options: [],
            },
            {
                id: 'duration',
                label: 'Set Duration',
                placeholder: 'Enter duration',
                type: 'select',
                options: ['12 Months', '24 Months', '36 Months'],
                registerName: 'duration',
            },
            {
                id: 'durationType',
                label: 'Duration Type',
                placeholder: 'Select duration type',
                type: 'select',
                options: ['Calendar Year', 'Flexible'],
                registerName: 'durationType',
            },
            {
                id: 'licenseFees',
                label: 'Set License Fees',
                placeholder: 'Enter license fees',
                type: 'number',
                registerName: 'licenseFees',
                options: [],
            },
            {
                id: 'renewable',
                label: 'Renewable',
                placeholder: '', // Add placeholder to match the expected type
                type: 'toggle', // For a toggle input
                registerName: 'renewable',
                options: [],
            },
        ],
    },
    {
        heading: 'Facility License Type',
        inputs: [
            {
                id: 'licenseName',
                label: 'License Name',
                placeholder: 'Enter license name',
                type: 'text',
                registerName: 'licenseName',
                options: [],
            },

            {
                id: 'description',
                label: 'Description',
                placeholder: 'Enter description',
                type: 'textarea',
                registerName: 'description',
                options: [],
            },
            {
                id: 'duration',
                label: 'Set Duration',
                placeholder: 'Enter duration',
                type: 'select',
                options: ['12 Months', '24 Months', '36 Months'],
                registerName: 'duration',
            },
            {
                id: 'durationType',
                label: 'Duration Type',
                placeholder: 'Select duration type',
                type: 'select',
                options: ['Calendar Year', 'Flexible'],
                registerName: 'durationType',
            },
            {
                id: 'licenseFees',
                label: 'Set License Fees',
                placeholder: 'Enter license fees',
                type: 'number',
                registerName: 'licenseFees',
                options: [],
            },
            {
                id: 'renewable',
                label: 'Renewable',
                placeholder: '', // Add placeholder to match the expected type
                type: 'toggle', // For a toggle input
                registerName: 'renewable',
                options: [],
            },
        ],
    },
    {
        heading: 'CPD License Type',
        inputs: [
            {
                id: 'licenseName',
                label: 'License Name',
                placeholder: 'Enter license name',
                type: 'text',
                registerName: 'licenseName',
            },

            {
                id: 'description',
                label: 'Description',
                placeholder: 'Enter description',
                type: 'textarea',
                registerName: 'description',
            },
            {
                id: 'duration',
                label: 'Set Duration',
                placeholder: 'Enter duration',
                type: 'select',
                options: ['12 Months', '24 Months', '36 Months'],
                registerName: 'duration',
            },
            {
                id: 'durationType',
                label: 'Duration Type',
                placeholder: 'Select duration type',
                type: 'select',
                options: ['Calendar Year', 'Flexible'],
                registerName: 'durationType',
            },
            {
                id: 'licenseFees',
                label: 'Set License Fees',
                placeholder: 'Enter license fees',
                type: 'number',
                registerName: 'licenseFees',
            },
            {
                id: 'renewable',
                label: 'Renewable',
                placeholder: '', // Add placeholder to match the expected type
                type: 'toggle', // For a toggle input
                registerName: 'renewable',
            },
        ],
    },
];

const RegulatorsSettings = () => {
    const searchParams = useSearchParams();
    const PAGE_LIMIT = 3;
    const [activeTab, setActiveTab] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editLicenseData, setEditLicenseData] = useState<null>(null);
    const [isDeleteDiaLog, setIsDeleteDiaLog] = useState(false);
    const [selectedLicenseId, setSelectedLicenseId] = useState<string | null>(
        null,
    );

    // ----------  API Calls  ----------
    // --------------------------------
    // --------------------------------
    const { data, isLoading, isFetching } = useGetLicencesQuery({
        id: '',
        currentTab: activeTab,
        page: Number(searchParams.get('page')) ?? 1,
        limit: PAGE_LIMIT,
        search: searchParams.get('search') ?? '',
    });

    // Create
    const [createLicense, { isLoading: isCreatingLicense }] =
        useCreateLicenseMutation();
    // Delete Liences
    const [deleteLicense, { isError: isDeleteError }] =
        useDeleteLicenseMutation();

    // Get single license
    const [getSingleLicense] = useGetSingleLicenseMutation();
    // Update license
    const [updateRegulatorLicences, { isLoading: isUpdating }] =
        useUpdateRegulatorLicencesMutation();

    // ----------  API Calls - End ----------

    const handleTabChange = (index: number) => {
        setActiveTab(index);
        const newSearchParams = new URLSearchParams(window.location.search);
        newSearchParams.set('page', '1');
        newSearchParams.delete('search');
        window.history.replaceState(null, '', `?${newSearchParams}`);
    };

    const handleOpenModal = () => {
        setIsModalOpen(true);
        setEditLicenseData(null);
    };

    const handleSubmit: (
        data: RegulatorsSettingsSchema,
    ) => Promise<void> = async (data: RegulatorsSettingsSchema) => {
        // same end point will receive the type of license
        if (!editLicenseData) {
            const result = await createLicense({ data, activeTab });
            if (!('error' in result)) {
                setIsModalOpen(false);
                toast.success('License created successfully');
            }
        } else {
            const result = await updateRegulatorLicences({
                data,
                activeTab,
            });
            if (!('error' in result)) {
                toast.success('License updated successfully');
                setEditLicenseData(null);
            }
        }

        setIsModalOpen(false);
    };

    const handleDelete = async () => {
        try {
            if (selectedLicenseId) {
                await deleteLicense({
                    roleId: selectedLicenseId,
                    currentTab: activeTab,
                });
                setIsDeleteDiaLog(false); // Close the modal
                setSelectedLicenseId(null); // Reset the selected license
                if (!isDeleteError) {
                    toast.success('License deleted successfully');
                }
            }
        } catch (error) {
            console.error(error);
            toast.error('An error occurred while deleting the license.');
        }
    };

    const handleEdit = async (id: string) => {
        const result = await getSingleLicense({
            id,
            currentTab: activeTab,
        });
        if (!('error' in result)) {
            const { data: licenseData } = result;
            setEditLicenseData(licenseData?.data as any); // Set the fetched data for editing
            setIsModalOpen(true); // Open the modal with edit data
        } else {
            toast.error('Failed to fetch license data');
        }
    };

    const handleDeleteConfirmation = (id: string) => {
        setSelectedLicenseId(id); // Store the license ID to delete
        setIsDeleteDiaLog(true); // Open the modal
    };

    return (
        <Suspense fallback={<div>Loading...</div>}>
            <div>
                <div className="container mt-4 md:mt-10">
                    <div className="flex items-start justify-between">
                        <div>
                            <h1 className="text-2xl font-bold">
                                Regulator Settings
                            </h1>
                            <p className="font-semibold text-gray-500">
                                Health Proffessional License Types
                            </p>
                        </div>

                        <Button
                            className="hidden lg:flex"
                            onClick={handleOpenModal}
                        >
                            <Plus strokeWidth={2.5} />
                            <span>Add {TABS_AND_LABELS[activeTab]}</span>
                        </Button>
                    </div>

                    <div className="mt-4 grid gap-2 lg:hidden">
                        <SearchInput
                            className="w-full bg-white"
                            placeholder="Search"
                        />

                        <Button
                            size={'sm'}
                            className="w-full"
                            onClick={handleOpenModal}
                        >
                            <Plus strokeWidth={2.5} />
                            <span>Add {TABS_AND_LABELS[activeTab]}</span>
                        </Button>
                    </div>

                    <div className="flex items-start justify-between">
                        {/* Tabs */}
                        <div className="scrollbar-hide flex gap-6 overflow-x-auto whitespace-nowrap">
                            {TABS_AND_LABELS.map((tab, index) => (
                                <div key={index}>
                                    <button
                                        className={cn(
                                            'mb-2 mt-4 text-sm font-semibold duration-200',
                                            activeTab === index
                                                ? 'text-primary'
                                                : 'text-gray-500 hover:text-primary',
                                        )}
                                        onClick={() => handleTabChange(index)}
                                    >
                                        {tab}
                                    </button>
                                    {activeTab === index && (
                                        <div className="h-1 w-full rounded-lg bg-[#4264D0]"></div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="hidden items-center justify-start gap-2 lg:flex">
                            <SearchInput
                                className="min-w-68 bg-white xl:min-w-96"
                                placeholder="Search"
                            />
                        </div>
                    </div>

                    <section className="mt-6">
                        <RegulatorsTable
                            data={data?.data || []}
                            pagination={{
                                page: data?.currentPage || 1,
                                pageSize: PAGE_LIMIT,
                                totalCount: data?.totalItems || 0,
                            }}
                            onSave={handleEdit}
                            loading={isLoading || isFetching}
                            onDelete={handleDeleteConfirmation}
                        />
                    </section>
                </div>

                <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                    <DialogContent showCloseIcon={true}>
                        <ModalContent
                            heading={MODAL_CONTENT[activeTab].heading}
                            inputs={MODAL_CONTENT[activeTab].inputs}
                            onClose={() => setIsModalOpen(false)}
                            onSubmit={handleSubmit}
                            isSubmitting={isCreatingLicense || isUpdating}
                            singleLicenseData={editLicenseData}
                            activeTab={activeTab}
                        />
                    </DialogContent>
                </Dialog>

                <ConfirmDiaLog
                    open={isDeleteDiaLog}
                    onOpenChange={setIsDeleteDiaLog}
                    description="Are you sure you want to delete this License?"
                    confirmButtonProps={{
                        onClick: handleDelete,
                        children: <>Delete</>,
                        variant: 'destructive',
                    }}
                    title="Delete License"
                />
            </div>
        </Suspense>
    );
};

export default RegulatorsSettings;
