'use client';
import React, { useMemo, useState } from 'react';
import MaintenanceScheduleTable from '@/components/features/facility/health/asset/maintenance-management/maintenance-schedule-table';
import MaintenanceScheduleModal from './maintenance-schedule-modal';
import ConfirmDialog from '@/components/common/confirm-dialog';
import { MaintenanceSchedule } from '@/types/types';
import { toast } from 'sonner';
import { EmptyState } from '@/components/common/empty-state';
import { File } from '@/assets/svgs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { UploadDialog } from '@/components/features/uploadsFiles/upload-dialog';
import {
    useDeleteMaintenanceScheduleMutation,
    useGetMaintenanceSchedulesQuery,
} from '@/store/api-slices/facility-owner/assets/maintainance-schedules-api';
import { useSearchParams } from 'next/navigation';
import Loader from '@/components/ui/loader';

const PAGE_SIZE = 10;

const MaintenanceSchedulesPage = () => {
    const searchParams = useSearchParams();
    const search = searchParams?.get('search')?.toLowerCase() || '';

    const [modalOpen, setModalOpen] = useState(false);
    const [mode, setMode] = useState<'add' | 'edit'>('add');
    const [selectedRow, setSelectedRow] = useState<MaintenanceSchedule | null>(
        null,
    );
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [rowToDelete, setRowToDelete] = useState<MaintenanceSchedule | null>(
        null,
    );
    const [page] = useState(1);

    const {
        data: maintenanceSchedulesData,
        isLoading,
        isFetching,
    } = useGetMaintenanceSchedulesQuery({
        page,
        limit: PAGE_SIZE,
    });

    const [deleteSchedule] = useDeleteMaintenanceScheduleMutation();

    const handleEdit = (scheduleId: string) => {
        const row = maintenanceSchedulesData?.data?.find(
            (item: MaintenanceSchedule) => item.scheduleId === scheduleId,
        );

        if (row) {
            setSelectedRow(row);
            setModalOpen(true);
            setMode('edit');
        }
    };

    const handleDelete = (scheduleId: string) => {
        const row = maintenanceSchedulesData?.data?.find(
            (item: MaintenanceSchedule) => item.scheduleId === scheduleId,
        );
        if (row) {
            setRowToDelete(row);
            setDeleteDialogOpen(true);
        }
    };

    const handleDeleteConfirm = async () => {
        if (rowToDelete?.scheduleId) {
            try {
                await deleteSchedule(rowToDelete.scheduleId).unwrap();
                toast.success('Maintenance schedule deleted successfully');
                setDeleteDialogOpen(false);
            } catch (error) {
                console.log(error);
                toast.error('Failed to delete maintenance schedule');
            }
        }
    };

    const filteredData = useMemo(() => {
        let filtered = maintenanceSchedulesData?.data || [];
        if (search) {
            filtered = filtered.filter((r) => {
                return r.assetName.toLowerCase().includes(search);
            });
        }

        return filtered;
    }, [search, maintenanceSchedulesData]);

    return (
        <div className="p-6">
            <h2 className="mb-3 text-lg font-bold text-black">
                Maintenance Schedules Overview
            </h2>
            {isLoading || isFetching ? (
                <Loader visible={isLoading || isFetching} />
            ) : !filteredData || filteredData.length === 0 ? (
                <EmptyState
                    title="No Asset Found"
                    description="No maintenance schedules currently found. Once available, all maintenance schedules will be displayed here."
                    icon={<File className="size-40" />}
                    button={
                        <div className="flex items-center justify-center gap-4">
                            <UploadDialog />
                            <Button
                                className="hidden sm:flex"
                                onClick={() => {
                                    setSelectedRow(null);
                                    setModalOpen(true);
                                    setMode('add');
                                }}
                            >
                                <Plus strokeWidth={2.5} />
                                <span>Add</span>
                            </Button>
                        </div>
                    }
                />
            ) : (
                <MaintenanceScheduleTable
                    data={filteredData}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    pagination={{
                        page,
                        pageSize: PAGE_SIZE,
                        totalCount: maintenanceSchedulesData?.totalItems || 0,
                    }}
                />
            )}
            <MaintenanceScheduleModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                mode={mode}
                initialData={selectedRow || {}}
            />
            <ConfirmDialog
                open={deleteDialogOpen}
                onOpenChange={setDeleteDialogOpen}
                title="Delete Schedule"
                description="Are you sure you want to delete this maintenance schedule?"
                confirmButtonProps={{
                    children: 'Delete',
                    onClick: handleDeleteConfirm,
                    variant: 'destructive',
                }}
            />
        </div>
    );
};

export default MaintenanceSchedulesPage;
