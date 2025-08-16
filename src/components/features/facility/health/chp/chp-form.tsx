import { Button } from '@/components/ui/button';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CHP, chpSchema } from './chp-schemas';
import { Loader2, PhoneCallIcon } from 'lucide-react';
import FormInputComponent from '@/components/ui/form-input-component';
import { cn } from '@/lib/utils';
import { DataTable } from '@/components/common/data-table';
// import AddBankDialog from './chp-AddBank-Dialog';
import { useEffect } from 'react';
// import {
//     useCreateNewBankMutation,
//     useDeleteBankMutation,
//     useUpdateBankMutation,
// } from '@/store/api-slices/facility/health/chp-api';
// import { toast } from 'sonner';

interface CHPFormProps {
    chp?: any;
    handler: SubmitHandler<Partial<CHP>>;
    submitButtonText?: string;
    readOnly?: boolean;
    className?: string;
}
export function CHPForm({
    chp,
    handler,
    submitButtonText = 'Save',
    readOnly,
    className,
}: CHPFormProps) {
    // const [openDialog, setOpenDialog] = useState(false);
    // const [dialogData, setDialogData] = useState<any>({});
    // const [edit, setEdit] = useState(false);

    // const [createNewBank] = useCreateNewBankMutation();
    // const [updateBank] = useUpdateBankMutation();
    // const [deleteBank] = useDeleteBankMutation();

    // const handleBank = async (data: any) => {
    //     try {
    //         let res;

    //         if (edit) {
    //             res = await updateBank(data);
    //         } else {
    //             res = await createNewBank(data);
    //         }

    //         if (res?.data?.success) {
    //             setOpenDialog(false);
    //             toast.success(res.data.message);
    //             return;
    //         }

    //         throw new Error('An error occurred');
    //     } catch (error) {
    //         console.log('Error:', error);

    //         toast.error('Something went wrong');
    //     }
    // };

    // const handleDialogData = (data: any) => {
    //     console.log('Dialog Data:', data);

    //     setEdit(true);
    //     setOpenDialog(true);
    //     setDialogData(data);
    // };

    // const handleDelete = async (data: string) => {
    //     const res = await deleteBank(data);

    //     if (res?.data?.success) {
    //         setOpenDialog(false);
    //         toast.success(res.data.message);
    //         return;
    //     }
    // };

    // TODO: place colums in parent
    const columns = [
        { accessorKey: 'bankName', header: 'Bank Name' },
        { accessorKey: 'branchName', header: 'Branch Name' },
        { accessorKey: 'accountName', header: 'Account Name' },
        { accessorKey: 'accountNumber', header: 'Account Number' },
        // {
        //     id: 'action',
        //     header: 'Action',
        //     cell: ({ row }: { row: any }) => (
        //         <button
        //             className="font-semibold text-[#4264D0] hover:text-[#4264D0] focus:outline-none"
        //             onClick={() => handleDialogData(row.original)}
        //         >
        //             Edit
        //         </button>
        //     ),
        //     enableSorting: false,
        //     enableHiding: false,
        // },
    ];

    // Form setup
    const form = useForm<CHP>({
        resolver: zodResolver(chpSchema),
        defaultValues: { ...chp },
    });

    const {
        register,
        formState: { isSubmitting, errors },
    } = form;

    useEffect(() => {
        form.reset({ ...chp });
    }, [chp, form]);

    return (
        <form
            onSubmit={form.handleSubmit(handler)}
            className={cn('space-y-8 text-left', className)}
        >
            <section className="space-y-2 rounded-lg border border-gray-200 bg-white p-5">
                <h4>Personal Details</h4>
                <p className="mt-1 text-sm text-[#475467]">
                    See all the CHP&apos;s details below
                </p>
                <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2">
                    <FormInputComponent
                        disabled={readOnly}
                        id="name"
                        type="text"
                        label="Name"
                        placeholder="Name"
                        {...register('name')}
                        error={errors.name?.message}
                    />

                    <FormInputComponent
                        disabled={readOnly}
                        id="idNumber"
                        type="text"
                        label="ID"
                        placeholder="ID number"
                        {...register('idNumber')}
                        error={errors.idNumber?.message}
                    />

                    <FormInputComponent
                        disabled={readOnly}
                        id="cluster"
                        type="text"
                        label="Cluster"
                        placeholder="Cluster"
                        {...register('cluster')}
                        error={errors.cluster?.message}
                    />

                    <FormInputComponent
                        disabled={readOnly}
                        id="phoneNumber"
                        type="tel"
                        label="Phone NUmber"
                        placeholder="Phone NUmber"
                        {...register('phoneNumber')}
                        icon={<PhoneCallIcon />}
                        iconPosition="start"
                        error={errors.phoneNumber?.message}
                    />

                    <FormInputComponent
                        disabled={readOnly}
                        className="col-span-full"
                        id="email"
                        type="email"
                        label="Email"
                        placeholder="Email"
                        {...register('email')}
                        icon={<PhoneCallIcon />}
                        iconPosition="start"
                        error={errors.email?.message}
                    />
                </div>
            </section>
            <section className="space-y-2 rounded-lg border border-gray-200 bg-white p-5">
                <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold">Add Bank</h4>

                    {/* <Button
                        size={'sm'}
                        type="button"
                        onClick={() => setOpenDialog && setOpenDialog(true)}
                    >
                        <Plus strokeWidth={2.5} />
                        <span>Add</span>
                    </Button> */}
                </div>

                <DataTable
                    border={false}
                    containerClassName="!rounded-xl border border-gray-200 p-0 my-3"
                    columns={columns || []}
                    data={chp?.banks || []}
                    loading={false}
                />
            </section>

            {!readOnly && (
                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full"
                >
                    {isSubmitting && (
                        <Loader2 className="size-5 animate-spin" />
                    )}
                    <span>{submitButtonText ?? 'Save'}</span>
                </Button>
            )}

            {/* <AddBankDialog
                open={openDialog ?? false}
                setOpen={setOpenDialog ?? (() => {})}
                handleBank={handleBank}
                dialogData={dialogData ?? {}}
                edit={edit}
                handleDelete={handleDelete}
            /> */}
        </form>
    );
}
