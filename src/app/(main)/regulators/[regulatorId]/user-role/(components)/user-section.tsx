import { File } from '@/assets/svgs';
import DashboardUsersTable from '@/components/features/dashboard/user-roles/dashboard-users-table';
import { Button } from '@/components/ui/button';
import Loader from '@/components/ui/loader';
import {
    useBlockRegulatorUserMutation,
    useDeleteRegulatorUserMutation,
    useGetRegulatorUsersQuery,
} from '@/store/api-slices/regulators/users-api';
import { FacilityUser } from '@/types/types';
import { Plus } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { toast } from 'sonner';

type Props = {
    onOpenDialog: (user?: FacilityUser) => void;
};

export default function FacilityUsersTable({ onOpenDialog }: Props) {
    const searchParams = useSearchParams();
    const PAGE_LIMIT = 5;
    const { data, isLoading, isFetching } = useGetRegulatorUsersQuery({
        facilityId: '1',
        page: Number(searchParams.get('page')) ?? 1,
        limit: PAGE_LIMIT,
        search: searchParams.get('search') ?? '',
    });
    const [
        deleteUser,
        { isLoading: isDeleting, isError: isDeleteError, data: deleteData },
    ] = useDeleteRegulatorUserMutation();

    const [
        blockUser,
        { isLoading: isBlocking, isError: isBlockError, data: blockData },
    ] = useBlockRegulatorUserMutation();

    const onDeleteUser = async (userId: string) => {
        if (confirm('Are you sure you want to delete this user?')) {
            await deleteUser({ userId });
            if (!isDeleteError || deleteData?.success) {
                toast.success('User deleted successfully');
            }
        }
    };

    const onBlockUser = async (userId: string) => {
        if (confirm('Are you sure you want to block this user?')) {
            await blockUser({ userId });
            if (!isBlockError || blockData?.success) {
                toast.success('User blocked successfully');
            }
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
                    onBlock={onBlockUser}
                    onDelete={onDeleteUser}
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
        </section>
    );
}
