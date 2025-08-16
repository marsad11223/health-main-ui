import DashboardUserRoleTable from '@/components/features/dashboard/user-roles/dashboard-user-roles-table';
import Loader from '@/components/ui/loader';
import {
    useDeleteRegulatorsRoleMutation,
    useGetRegulatorsRolesQuery,
} from '@/store/api-slices/regulators/roles-api';
import { FacilityUserRole } from '@/types/types';
import { useSearchParams } from 'next/navigation';
import { toast } from 'sonner';

type Props = {
    onOpenDialog: (role: FacilityUserRole) => void;
};

export default function FacilityRolesSection({ onOpenDialog }: Props) {
    const searchParams = useSearchParams();
    const PAGE_LIMIT = 5;
    const { data, isLoading, isFetching } = useGetRegulatorsRolesQuery({
        facilityId: '1',
        page: Number(searchParams.get('page')) ?? 1,
        limit: PAGE_LIMIT,
        search: searchParams.get('search') ?? '',
    });

    const [
        deleteRole,
        {
            isLoading: isDeleting,
            isError: isDeleteError,
            data: deleteMutationData,
        },
    ] = useDeleteRegulatorsRoleMutation();

    const onDeleteRole = async (roleId: string) => {
        if (confirm('Are you sure you want to delete this role?')) {
            await deleteRole({ roleId: roleId });
            if (!isDeleteError && deleteMutationData?.success) {
                toast.success('Role deleted successfully');
            }
        }
    };

    return (
        <section className="mt-6">
            <h2 className="mb-3 font-bold capitalize text-black">
                List view of roles and description
            </h2>

            <Loader visible={isLoading || isFetching || isDeleting} />

            {!isLoading && data && data.success && data.data && (
                <DashboardUserRoleTable
                    data={data.data}
                    pagination={{
                        page: data.currentPage,
                        pageSize: PAGE_LIMIT,
                        totalCount: data.totalItems,
                    }}
                    onEdit={onOpenDialog}
                    onDelete={onDeleteRole}
                />
            )}
        </section>
    );
}
