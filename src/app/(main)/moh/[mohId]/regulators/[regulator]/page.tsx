'use client';
import { Button } from '@/components/ui/button';
import React, { Suspense, useEffect, useState } from 'react';
import { ColumnDef } from '@tanstack/react-table';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { RegulatorProfessionals } from '@/types/types';
import { DataTable } from '@/components/common/data-table';
import MohRegulatoryForm from '@/components/features/moh/moh-regulator-form';
import { useSearchParams } from 'next/navigation';
import { useGetMohRegulatorDetailsQuery } from '@/store/api-slices/moh/regulators-api';
import { SearchInput } from '@/components/common/search-input';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { TabLink, TabLinks } from '@/components/common/tab-links';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { StatusBadge } from '@/components/common/status-badge';

type TabType = 'regulatorDetails' | 'professionals';

const tabs: TabLink[] = [
    {
        title: 'Professionals',
        key: 'professionals',
    },
    { title: 'Regulator Details', key: 'regulatorDetails' },
];

const RegulatorDetails = ({
    params,
}: {
    params: Promise<{ regulator: string }>;
}) => {
    const PAGE_LIMIT = 3;
    const searchParams = useSearchParams();
    const tabKey = (searchParams.get('tab') as TabType) || 'professionals';
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [regulatorId, setRegulatorId] = useState<string | null>(null);

    const { data, isLoading, isFetching } = useGetMohRegulatorDetailsQuery<any>(
        {
            id: regulatorId,
            limit: PAGE_LIMIT,
            page: Number(searchParams.get('page')) ?? 1,
            search: searchParams.get('search') || '',
            tab: tabKey,
        },
    );

    useEffect(() => {
        const fetchParams = async () => {
            const resolvedParams = await params;
            setRegulatorId(resolvedParams.regulator);
        };

        fetchParams();
    }, [params]);

    const columns: ColumnDef<RegulatorProfessionals>[] = [
        {
            accessorKey: 'licenseNo',
            header: 'License No.',
        },
        {
            accessorKey: 'idNumber',
            header: 'ID Number',
        },
        {
            accessorKey: 'caderType',
            header: 'Cader Type',
        },

        {
            accessorKey: 'licenseStatus',
            header: 'License Status',
            cell({ row }: { row: { original: { licenseStatus: string } } }) {
                return <StatusBadge>{row.original.licenseStatus}</StatusBadge>;
            },
        },
        {
            id: 'action',
            header: 'Action',
            cell: ({ row }) => (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button size="sm">View</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        {row?.original?.facilitiesAssigned?.map(
                            (facility, index) => (
                                <DropdownMenuItem key={index}>
                                    {facility}
                                </DropdownMenuItem>
                            ),
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>
            ),
        },
    ];

    return (
        <div>
            <div className="container md:pt-10">
                <div className="ml-0 flex items-start justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            Kenya Medical Practitioners and Dentists Council
                        </h1>
                        <p className="font-semibold text-gray-500">
                            Organization Details
                        </p>
                    </div>
                </div>

                <Tabs
                    defaultValue={tabKey || 'professionals'}
                    className="w-full"
                >
                    <div className="my-4 flex w-full flex-col justify-between lg:flex-row lg:items-start">
                        <TabLinks
                            tabs={tabs}
                            className="h-full flex-1 items-stretch gap-4 px-0 text-left"
                            orientation="horizontal"
                        />
                        {tabKey === 'professionals' ? (
                            <div className="flex items-center justify-end">
                                <Button
                                    onClick={() => setIsEditModalOpen(true)}
                                    className="my-3 min-w-40"
                                    size={'lg'}
                                >
                                    Edit
                                </Button>
                            </div>
                        ) : (
                            <SearchInput className="w-full bg-white lg:w-96" />
                        )}
                    </div>
                    <Suspense fallback={<div>Loading...</div>}>
                        <TabsContent value="professionals">
                            <MohRegulatoryForm
                                showHeading={false}
                                data={data?.data}
                                showSubmitBtns={false}
                            />
                        </TabsContent>

                        <TabsContent value="regulatorDetails">
                            <DataTable
                                columns={columns}
                                data={data?.data || []}
                                pagination={{
                                    page: data?.currentPage || 1,
                                    pageSize: PAGE_LIMIT,
                                    totalCount: data?.totalItems,
                                }}
                                loading={isLoading || isFetching}
                            />
                        </TabsContent>
                    </Suspense>
                </Tabs>

                <Dialog
                    open={isEditModalOpen}
                    onOpenChange={setIsEditModalOpen}
                >
                    <DialogContent
                        className="max-w-5xl px-0 pt-0"
                        showCloseIcon={true}
                    >
                        <DialogTitle />
                        <MohRegulatoryForm
                            showHeading={false}
                            showSubmitBtns={true}
                            width="w-full"
                            data={data?.data}
                            isEditModalOpen={isEditModalOpen}
                            setIsEditModalOpen={setIsEditModalOpen}
                        />
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
};

export default RegulatorDetails;
