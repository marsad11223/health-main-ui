import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { ColumnDef } from '@tanstack/react-table';
import { Plus } from 'lucide-react';
import React, { useEffect } from 'react';

import { useState } from 'react';
import AddAssetsDialog from './add-assets-dialog';
import { OwnerEmployeeAssetsSchema } from '@/lib/constants/schema';
import { UseFormReturn } from 'react-hook-form';

type FacilityData = {
    data: any[];
    isEdit: boolean;
    open: boolean;
    dialogData: any;
};

const AddFacility = ({
    form,
    error,
    data,
    detailsForm = false,
}: {
    form?: UseFormReturn<OwnerEmployeeAssetsSchema>;
    error?: React.ReactNode;
    data?: any[];
    detailsForm?: boolean;
}) => {
    const [handlefacilityData, setHandlefacilityData] = useState<FacilityData>({
        data: [],
        isEdit: false,
        open: false,
        dialogData: {},
    });

    const handleEditData = (data: any) => {
        setHandlefacilityData({
            ...handlefacilityData,
            open: true,
            dialogData: data,
            isEdit: true,
        });
    };

    const handleAssets = (data: any) => {
        let updatedData: any[] = [];
        console.log('data', data);
        setHandlefacilityData((prev) => {
            // Check if the department already exists based on ID

            const existingIndex = prev?.data?.findIndex(
                (dept) => dept.id === data.id,
            );

            if (existingIndex !== -1) {
                // Update existing department
                updatedData = [...prev?.data];
                updatedData[existingIndex] = {
                    ...updatedData[existingIndex],
                    ...data,
                };

                return {
                    ...prev,
                    data: updatedData,
                    open: false,
                };
            } else {
                // Add new department with a unique ID
                const newData = {
                    ...data,
                    id: Date.now(), // Generate new ID
                };
                updatedData = [...prev?.data, newData];

                return {
                    ...prev,
                    data: updatedData,
                    open: false,
                };
            }
        });

        if (form && !detailsForm) {
            form.setValue('facility', updatedData);
        }
    };

    const columns: ColumnDef<any>[] = [
        {
            accessorKey: 'facilityName',
            header: 'Facility Name',
        },
        {
            accessorKey: 'facilityType',
            header: 'facility Type',
        },
        {
            accessorKey: 'kephLevel',
            header: 'KEPH Level',
        },
        {
            accessorKey: 'startDate',
            header: 'Start Date',
        },
        {
            accessorKey: 'action',
            header: 'Action',
            cell: ({ row }) => (
                <div
                    onClick={() => handleEditData(row.original)}
                    className="text-blue-500"
                >
                    Edit
                </div>
            ),
        },
    ];

    useEffect(() => {
        if (data && data.length > 0) {
            setHandlefacilityData((prev) => ({
                ...prev,
                data: data,
            }));
        }
    }, [data]);

    return (
        <section className="space-y-2 rounded-lg border border-gray-200 bg-white p-5">
            <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold">Assign Facility</h4>

                <Button
                    onClick={() =>
                        setHandlefacilityData({
                            ...handlefacilityData,
                            open: true,
                            isEdit: false,
                            dialogData: {},
                        })
                    }
                    size={'sm'}
                    type="button"
                >
                    <Plus strokeWidth={2.5} />
                    <span>Assign</span>
                </Button>
            </div>

            <DataTable
                border={false}
                containerClassName="!rounded-xl border border-gray-200 p-0 my-3"
                columns={columns || []}
                data={handlefacilityData?.data || []}
                loading={false}
            />

            <div>{error}</div>

            <AddAssetsDialog
                open={handlefacilityData.open}
                setOpen={(value: boolean) =>
                    setHandlefacilityData((prev: any) => ({
                        ...prev,
                        open: value,
                    }))
                }
                handleSubmit={handleAssets}
                dialogData={handlefacilityData.dialogData ?? {}}
                edit={handlefacilityData.isEdit}
            />
        </section>
    );
};

export default AddFacility;
