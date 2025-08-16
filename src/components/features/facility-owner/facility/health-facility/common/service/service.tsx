import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { ServicePointsModal } from './Add-service-dialog';
import { service } from '../Columns';
import { ServicePointsForm } from '@/lib/constants/schema';

type ServicePointsState = {
    data: any[];
    isEdit: boolean;
    open: boolean;
    dialogData: any;
};

const Service = ({
    errors,
    form,
    showAdd = true,
    data,
}: {
    errors?: React.ReactNode;
    form?: any;
    data?: ServicePointsForm[];
    showAdd?: boolean;
}) => {
    const [servicePoints, setServicePoints] = useState<ServicePointsState>({
        data: [],
        isEdit: false,
        open: false,
        dialogData: {},
    });

    const addServicePoint = (data: any) => {
        let updatedData: any[] = [];
        setServicePoints((prev) => {
            // Check if the service point already exists (edit mode)
            const existingIndex = prev.data.findIndex(
                (item) => item.id === data.id,
            );

            // If editing, update the existing item; otherwise, add a new one
            updatedData =
                existingIndex !== -1
                    ? prev.data.map((item, index) =>
                          index === existingIndex ? { ...data } : item,
                      )
                    : [...prev.data, { ...data, id: Date.now() }]; // Assign ID for new entries

            return {
                ...prev,
                data: updatedData,
                open: false,
            };
        });

        if (!form) return;
        form.setValue('services', updatedData);
    };
    const serviceColumns = useMemo(
        () => [
            ...service,
            {
                id: 'action',
                header: 'Action',
                cell: ({ row }: { row: any }) => (
                    <Button
                        size="sm"
                        variant="ghost"
                        className="text-primary hover:bg-primary/10"
                        onClick={(e) => {
                            e.preventDefault();
                            setServicePoints((prev) => ({
                                ...prev,
                                open: true,
                                isEdit: true,
                                dialogData: row.original,
                            }));
                        }}
                    >
                        Edit
                    </Button>
                ),
                enableSorting: false,
                enableHiding: false,
            },
        ],
        [],
    );

    useEffect(() => {
        if (data && data) {
            setServicePoints((prev) => ({
                ...prev,
                data: data,
            }));
        }
    }, [data]);

    return (
        <div>
            <div className="rounded-lg border bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                    <h2 className="mb-1 text-base font-semibold">
                        Add Service Points
                    </h2>
                    {showAdd && (
                        <Button
                            onClick={() =>
                                setServicePoints((prev) => ({
                                    ...prev,
                                    open: true,
                                    isEdit: false,
                                    dialogData: {},
                                }))
                            }
                            size={'sm'}
                            type="button"
                        >
                            <Plus strokeWidth={2.5} />
                            <span>Add</span>
                        </Button>
                    )}
                </div>
                <DataTable
                    data={servicePoints?.data ?? []}
                    columns={serviceColumns || []}
                    containerClassName="!rounded-xl border border-gray-200 p-0 my-3"
                />

                {errors}
            </div>

            <ServicePointsModal
                title="Add Service Point"
                open={servicePoints.open}
                data={servicePoints.dialogData}
                onFormSubmit={addServicePoint}
                onOpenChange={() =>
                    setServicePoints((prev) => ({
                        ...prev,
                        open: false,
                        isEdit: false,
                    }))
                }
                isEdit={servicePoints.isEdit}
                handleDelete={() =>
                    setServicePoints((prev) => ({
                        ...prev,
                        open: false,
                        data: prev.data.filter(
                            (item) => item.id !== servicePoints.dialogData.id,
                        ),
                    }))
                }
            />
        </div>
    );
};

export default Service;
