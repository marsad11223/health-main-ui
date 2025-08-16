import React from 'react';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { serviceOffered } from '../Columns';
import { AddServiceOffer } from './Add-service-offer';

type ServiceOfferedState = {
    data: any[];
    isEdit: boolean;
    open: boolean;
    dialogData: any;
};

const ServiceOffered = ({
    errors,
    form,
}: {
    errors: React.ReactNode;
    form: any;
}) => {
    const [serviceOffer, setServiceOffer] = useState<ServiceOfferedState>({
        data: [],
        isEdit: false,
        open: false,
        dialogData: {},
    });

    const addServiceOffer = (data: any) => {
        let updatedData: any[] = [];
        setServiceOffer((prev) => {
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
        form.setValue('serviceOffered', updatedData);
    };

    const serviceColumns = useMemo(
        () => [
            ...serviceOffered,
            {
                id: 'action',
                header: 'Action',
                cell: ({ row }: { row: any }) => (
                    <Button
                        size="sm"
                        onClick={(e) => {
                            e.preventDefault();
                            setServiceOffer((prev) => ({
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

    return (
        <section>
            <div className="rounded-lg border bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                    <h2 className="mb-1 text-base font-semibold">
                        Add Service Offered
                    </h2>
                    <Button
                        onClick={() =>
                            setServiceOffer((prev) => ({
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
                </div>
                <DataTable
                    data={serviceOffer?.data ?? []}
                    columns={serviceColumns || []}
                    containerClassName="!rounded-xl border border-gray-200 p-0 my-3"
                />

                {errors}
            </div>

            <AddServiceOffer
                title={
                    !serviceOffer?.isEdit
                        ? 'Add Service Offered'
                        : 'Edit Service Offered'
                }
                open={serviceOffer?.open}
                onFormSubmit={addServiceOffer}
                data={serviceOffer?.dialogData || {}}
                onOpenChange={() =>
                    setServiceOffer((prev) => ({
                        ...prev,
                        open: false,
                        isEdit: false,
                    }))
                }
                isEdit={serviceOffer?.isEdit}
                handleDelete={() =>
                    setServiceOffer((prev) => ({
                        ...prev, // TODO
                        open: false,
                        data: prev.data.filter(
                            (item) => item.id !== serviceOffer.dialogData.id,
                        ),
                    }))
                }
            />

            {/* <AddServiceOffer 
                open={serviceOffer.open}
                onOpenChange={(open: boolean) =>
                    setServiceOffer((prev) => ({ ...prev, open }))
                }
                isEdit={serviceOffer.isEdit}
                dialogData={serviceOffer?.dialogData}
                onSubmit={addServiceOffer}
                form={form}
            /> */}
        </section>
    );
};

export default ServiceOffered;
