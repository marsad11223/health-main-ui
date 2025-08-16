import { File } from '@/assets/svgs';
import DashboardUsersTable from '@/components/features/dashboard/user-roles/dashboard-users-table';
import { Button } from '@/components/ui/button';
import Loader from '@/components/ui/loader';
import {
    useBlockFacilityOwnerUserMutation,
    useDeleteFacilityOwnerUserMutation,
    useGetFacilityOwnerUsersQuery,
} from '@/store/api-slices/facility-owner/role/users-api';
import { FacilityUser } from '@/types/types';
import { Plus } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import ConfirmDiaLog from '@/components/common/confirm-dialog';
import { useState } from 'react';

type Props = {
    onOpenDialog: (user?: FacilityUser) => void;
};

export default function FacilityUsersTable({ onOpenDialog }: Props) {
    const searchParams = useSearchParams();
    const PAGE_LIMIT = 5;
    const { data, isLoading, isFetching } = useGetFacilityOwnerUsersQuery({
        facilityId: '1',
        page: Number(searchParams.get('page')) ?? 1,
        limit: PAGE_LIMIT,
        search: searchParams.get('search') ?? '',
    });
    const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
    const [confirmationState, setConfirmationState] = useState({
        title: '',
        description: '',
        buttonText: '',
        buttonVariant: '',
        buttonHandler: () => {},
    });
    const [
        deleteUser,
        { isLoading: isDeleting, isError: isDeleteError, data: deleteData },
    ] = useDeleteFacilityOwnerUserMutation();

    const [
        blockUser,
        { isLoading: isBlocking, isError: isBlockError, data: blockData },
    ] = useBlockFacilityOwnerUserMutation();

    const onDeleteUser = async (userId: string) => {
        await deleteUser({ userId });
        if (!isDeleteError || deleteData?.success) {
            toast.success('User deleted successfully');
        }
        setOpenConfirmDialog(false);
    };

    const onBlockUser = async (userId: string) => {
        if (confirm('Are you sure you want to block this user?')) {
            await blockUser({ userId });
            if (!isBlockError || blockData?.success) {
                toast.success('User blocked successfully');
            }
            setOpenConfirmDialog(false);
        }
    };
    const handleAction = (actionType: 'delete' | 'block', actionData: any) => {
        switch (actionType) {
            case 'delete':
                setConfirmationState({
                    title: 'Delete User',
                    description: 'Are you sure you want to delete this user?',
                    buttonHandler: () => onDeleteUser(actionData.id),
                    buttonText: 'Delete',
                    buttonVariant: 'destructive',
                });
                setOpenConfirmDialog(true);
                break;
            case 'block':
                setConfirmationState({
                    title: 'Block User',
                    description: 'Are you sure you want to block this user?',
                    buttonHandler: () => onBlockUser(actionData.id),
                    buttonText: 'Block',
                    buttonVariant: 'default',
                });
                setOpenConfirmDialog(true);
                break;
            default:
                break;
        }
    };
    return (
        <section className="mt-6">
            <h2 className="mb-3 font-bold capitalize text-black">
                List view of users and description
            </h2>

            <Loader
                visible={isLoading || isFetching || isDeleting || isBlocking}
            />
            {!isLoading && data && data.data && data.data.length > 0 ? (
                <DashboardUsersTable
                    data={data?.data}
                    onEdit={onOpenDialog}
                    onBlock={(id) => handleAction('block', { id })}
                    onDelete={(id) => handleAction('delete', { id })}
                    pagination={{
                        page: data.currentPage,
                        pageSize: PAGE_LIMIT,
                        totalCount: data.totalItems,
                    }}
                />
            ) : (
                <div className="my-24 flex flex-col items-center justify-center gap-2">
                    <File className="h-28" />
                    <h2 className="text-lg font-semibold">No User Found</h2>
                    <p className="max-w-96 text-center">
                        Click on “+ Add New User” to create new user and assign
                        roles
                    </p>

                    <Button onClick={() => onOpenDialog()}>
                        <Plus></Plus>
                        <span>New User</span>
                    </Button>
                </div>
            )}
            <ConfirmDiaLog
                title={confirmationState.title}
                open={openConfirmDialog}
                onOpenChange={setOpenConfirmDialog}
                description={confirmationState.description}
                confirmButtonProps={{
                    children: <>{confirmationState.buttonText}</>,
                    onClick: confirmationState.buttonHandler,
                    variant: confirmationState.buttonVariant as any,
                }}
            />
        </section>
    );
}
