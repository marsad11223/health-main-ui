import DashboardUserRoleTable from '@/components/features/dashboard/user-roles/dashboard-user-roles-table';
import Loader from '@/components/ui/loader';
import {
    useDeleteFacilityRoleMutation,
    useGetFacilityRolesQuery,
} from '@/store/api-slices/facility/role/roles-api';
import { FacilityUserRole } from '@/types/types';
import { useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import ConfirmDiaLog from '@/components/common/confirm-dialog';
import React from 'react';

type Props = {
    onOpenDialog: (role: FacilityUserRole) => void;
};

export default function FacilityRolesSection({ onOpenDialog }: Props) {
    const searchParams = useSearchParams();
    const PAGE_LIMIT = 5;
    const [openDialog, setOpenDialog] = React.useState(false);
    const [roleId, setRoleId] = React.useState('');

    const { data, isLoading, isFetching } = useGetFacilityRolesQuery({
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
    ] = useDeleteFacilityRoleMutation();

    const onDeleteRole = async (roleId: string) => {
        await deleteRole({ roleId });
        if (!isDeleteError && deleteMutationData?.success) {
            toast.success('Role deleted successfully');
        }
        setOpenDialog(false);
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
                    onDelete={(prop) => {
                        setOpenDialog(true);
                        setRoleId(prop);
                    }}
                />
            )}
            <ConfirmDiaLog
                title={'Delete Role'}
                description={'Are you sure you want to delete this role?'}
                open={openDialog}
                onOpenChange={setOpenDialog}
                confirmButtonProps={{
                    children: (
                        <>
                            <p>Delete</p>
                        </>
                    ),
                    onClick: () => onDeleteRole(roleId),
                    variant: 'destructive',
                }}
            />
        </section>
    );
}
