import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import AddBankDialog from './Add-banks-dialog';
import { bank } from '../Columns';
import { CHPBankForm } from '@/lib/constants/schema';

type bankState = {
    data: any[];
    isEdit: boolean;
    open: boolean;
    dialogData: any;
};

const Banks = ({
    form,
    errors,
    showAdd = true,
    data,
}: {
    form?: any;
    errors?: React.ReactNode;
    data?: CHPBankForm[];
    showAdd?: boolean;
}) => {
    const [addBank, setAddBanks] = useState<bankState>({
        data: [],
        isEdit: false,
        open: false,
        dialogData: {},
    });

    const AddBank = (data: any) => {
        let updatedData: any[] = [];
        setAddBanks((prev) => {
            // Check if the bank already exists (edit mode)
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
        form.setValue('banks', updatedData);
    };

    const handleDeleteBank = (id: string) => {
        setAddBanks((prev) => ({
            ...prev,
            open: false,
            data: prev.data.filter((item) => item.id !== id),
        }));

        if (!form) return; // if form is not provided, exit early
        form.setValue(
            'banks',
            addBank.data.filter((item) => item.id !== id),
        );
    };

    const bankColumns = useMemo(
        () => [
            ...bank,
            {
                id: 'action',
                header: () => <div className="text-right">Actions</div>,
                cell: ({ row }: { row: any }) => (
                    <div className="flex justify-end">
                        <Button
                            size="sm"
                            variant={'ghost'}
                            className="text-primary"
                            onClick={(e) => {
                                e.preventDefault();
                                setAddBanks((prev) => ({
                                    ...prev,
                                    open: true,
                                    isEdit: true,
                                    dialogData: row.original,
                                }));
                            }}
                        >
                            Edit
                        </Button>
                    </div>
                ),
                enableSorting: false,
                enableHiding: false,
            },
        ],
        [],
    );

    useEffect(() => {
        if (data && data) {
            setAddBanks((prev) => ({
                ...prev,
                data: data,
            }));
        }
    }, [data]);

    return (
        <section>
            <DataTable data={addBank.data || []} columns={bankColumns || []}>
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="mb-1 text-base font-semibold">Add Bank</h2>

                    {showAdd && (
                        <Button
                            size={'sm'}
                            type="button"
                            onClick={() =>
                                setAddBanks((prev) => ({
                                    ...prev,
                                    open: true,
                                    isEdit: false,
                                }))
                            }
                        >
                            <Plus strokeWidth={2.5} />
                            <span>Add</span>
                        </Button>
                    )}
                </div>

                {errors}
            </DataTable>

            <AddBankDialog
                open={addBank.open}
                setOpen={() =>
                    setAddBanks((prev) => ({ ...prev, open: false }))
                }
                dialogData={addBank.dialogData}
                handleBank={AddBank}
                edit={addBank.isEdit}
                handleDelete={() => handleDeleteBank(addBank.dialogData.id)}
            />
        </section>
    );
};

export default Banks;
