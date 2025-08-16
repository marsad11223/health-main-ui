import React from 'react';
import { DataTable } from '@/components/common/data-table';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { contacts } from '../Columns';
import { AddContacts } from './add-contacts';

type ContactsTypes = {
    data: any[];
    isEdit: boolean;
    open: boolean;
    dialogData: any;
};

const Contacts = ({
    errors,
    form,
}: {
    errors?: React.ReactNode;
    form?: any;
}) => {
    const [contact, setContact] = useState<ContactsTypes>({
        data: [],
        isEdit: false,
        open: false,
        dialogData: {},
    });

    const addServiceOffer = (data: any) => {
        let updatedData: any[] = [];
        setContact((prev) => {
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
        form?.setValue('contacts', updatedData);
    };

    const contactsColumns = useMemo(
        () => [
            ...contacts,
            {
                id: 'action',
                header: () => <div className="text-right">Actions</div>,
                cell: ({ row }: { row: any }) => (
                    <div className="flex justify-end">
                        <Button
                            size="sm"
                            onClick={(e) => {
                                e.preventDefault();
                                setContact((prev) => ({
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

    return (
        <section>
            <DataTable
                data={contact?.data ?? []}
                columns={contactsColumns || []}
            >
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="mb-1 text-base font-semibold">
                        Add Contact
                    </h2>
                    <Button
                        onClick={() =>
                            setContact((prev) => ({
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
                {errors}
            </DataTable>

            <AddContacts
                title={!contact?.isEdit ? 'Add Contact' : 'Edit Contact'}
                open={contact?.open}
                onFormSubmit={addServiceOffer}
                data={contact?.dialogData || {}}
                onOpenChange={() =>
                    setContact((prev) => ({
                        ...prev,
                        open: false,
                        isEdit: false,
                    }))
                }
                isEdit={contact?.isEdit}
                handleDelete={() =>
                    setContact((prev) => ({
                        ...prev, // TODO
                        open: false,
                        data: prev.data.filter(
                            (item) => item.id !== contact.dialogData.id,
                        ),
                    }))
                }
            />

            {/* <AddServiceOffer 
                open={contact.open}
                onOpenChange={(open: boolean) =>
                    setServiceOffer((prev) => ({ ...prev, open }))
                }
                isEdit={contact.isEdit}
                dialogData={contact?.dialogData}
                onSubmit={addServiceOffer}
                form={form}
            /> */}
        </section>
    );
};

export default Contacts;
