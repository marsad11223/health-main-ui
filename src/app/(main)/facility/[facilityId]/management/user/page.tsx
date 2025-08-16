'use client';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useState, lazy, Suspense, useEffect } from 'react';

import {
    useCreateFacilityRoleMutation,
    useUpdateFacilityRoleMutation,
} from '@/store/api-slices/facility/role/roles-api';
import { FacilityUser, FacilityUserRole, RolePermissions } from '@/types/types';
import FacilityUserRoleDialog from '@/components/features/dashboard/user-roles/user-roles-dialog';
import FacilityUsersDialog from '@/components/features/dashboard/user-roles/users-dialog';
import {
    useCreateFacilityUserMutation,
    useUpdateFacilityUserMutation,
} from '@/store/api-slices/facility/role/users-api';
import { useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { SearchInput } from '@/components/common/search-input';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { TabLinks } from '@/components/common/tab-links';

const FacilityUsersSection = lazy(() => import('./user-section'));
const FacilityRolesSection = lazy(() => import('./role-section'));

const TABS = [
    { key: 'roles', title: 'Role Management' },
    { key: 'users', title: 'User Management' },
];

type TabType = 'roles' | 'users';

export default function DashboardUserManagementPage() {
    const searchParams = useSearchParams();
    const [activeTab, setActiveTab] = useState<TabType>(
        (searchParams.get('tab') as TabType) ?? 'roles',
    );
    const [openUserDialog, setOpenUserDialog] = useState(false);
    const [openRoleDialog, setOpenRoleDialog] = useState(false);
    const [currentRole, setCurrentRole] = useState<
        FacilityUserRole | undefined
    >(undefined);
    const [currentUser, setCurrentUser] = useState<FacilityUser | undefined>(
        undefined,
    );
    const [newRecord, setNewRecord] = useState(false);
    const defaultTab = searchParams.get('tab') ?? 'roles';

    // Role Mutations
    const [createRole, { isLoading: isCreatingRole }] =
        useCreateFacilityRoleMutation();
    const [updateRole, { isLoading: isUpdatingRole }] =
        useUpdateFacilityRoleMutation();

    // User Mutations
    const [createUser, { isLoading: isCreatingUser }] =
        useCreateFacilityUserMutation();
    const [updateUser, { isLoading: isUpdatingUser }] =
        useUpdateFacilityUserMutation();

    // Clearing the current role and user when dialog is closed
    useEffect(() => {
        if (!openRoleDialog) {
            setCurrentRole(undefined);
        }
        if (!openUserDialog) {
            setCurrentUser(undefined);
        }
    }, [openRoleDialog, openUserDialog]);

    useEffect(() => {
        setActiveTab((searchParams.get('tab') as TabType) || 'roles');
    }, [searchParams]);

    const openRolesDialog = (role?: FacilityUserRole) => {
        // Setting initial values for the dialog
        setCurrentRole({
            id: role?.id ?? '',
            name: role?.name ?? '',
            description: role?.description ?? '',
            permissions: role?.permissions ?? [],
            createdAt: role?.createdAt ?? '',
        });
        // Setting the dialog to create new record or edit existing record
        setNewRecord(!role);
        // Opening the dialog
        setOpenRoleDialog(true);
    };

    const openUsersDialog = (user?: FacilityUser) => {
        setCurrentUser({
            id: user?.id ?? '',
            userId: user?.userId ?? '',
            firstName: user?.firstName ?? '',
            lastName: user?.lastName ?? '',
            email: user?.email ?? '',
            phone: user?.phone ?? '',
            role: user?.role ?? {
                id: '',
                name: '',
                description: '',
                permissions: [],
                createdAt: '',
            },
            createdAt: user?.createdAt ?? '',
        });
        setNewRecord(!user);
        setOpenUserDialog(true);
    };

    const onClickAddButton = () => {
        switch (activeTab) {
            case 'roles':
                openRolesDialog();
                break;
            case 'users':
                openUsersDialog();
                break;
            default:
                break;
        }
    };

    const onSaveRole = async () => {
        const role = currentRole;
        if (!role) return;
        if (newRecord) {
            const result = await createRole({ role });
            if (!('error' in result)) {
                setOpenRoleDialog(false);
                toast.success('Role created successfully');
            }
        } else {
            const result = await updateRole({ role });
            if (!('error' in result)) {
                setOpenRoleDialog(false);
                toast.success('Role updated successfully');
            }
        }
    };

    const onSaveUser = async (user: FacilityUser | undefined) => {
        if (!user) return;
        if (newRecord) {
            const result = await createUser({ user });
            if (!('error' in result)) {
                setOpenUserDialog(false);
                toast.success('User created successfully');
            }
        } else {
            const result = await updateUser({ user });
            if (!('error' in result)) {
                setOpenUserDialog(false);
                toast.success('User updated successfully');
            }
        }
    };

    const onChangeRolePermission = (permission: RolePermissions) => {
        if (!currentRole) return;
        setCurrentRole({
            ...currentRole,
            permissions: currentRole.permissions.includes(permission)
                ? currentRole.permissions.filter((p) => p !== permission)
                : [...currentRole.permissions, permission],
        });
    };

    return (
        <div>
            <div className="container pt-4 md:pt-10">
                <div className="flex items-end justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Role Management</h1>
                        <p className="font-semibold text-gray-500">
                            View/create and edit roles
                        </p>
                    </div>
                    <Button
                        className="hidden md:flex"
                        onClick={onClickAddButton}
                    >
                        <Plus strokeWidth={2.5} />
                        <span>
                            {activeTab === 'roles' && 'New Role'}
                            {activeTab === 'users' && 'New User'}
                        </span>
                    </Button>
                </div>

                <div className="mt-4 grid gap-2 md:hidden">
                    <SearchInput className="w-full bg-white" />
                    <Button
                        size={'sm'}
                        className="w-full"
                        onClick={onClickAddButton}
                    >
                        <Plus strokeWidth={2.5} />
                        <span>
                            {activeTab === 'roles' && 'New Role'}
                            {activeTab === 'users' && 'New User'}
                        </span>
                    </Button>
                </div>

                <div className="mt-4">
                    <Tabs defaultValue={defaultTab} className="w-full">
                        {/* Tabs Header */}
                        <div className="flex items-center justify-between">
                            <TabLinks tabs={TABS} />
                            <div className="hidden md:block">
                                <SearchInput className="min-w-96 bg-white" />
                            </div>
                        </div>

                        {/* Tabs Content */}
                        <Suspense
                            fallback={
                                <div className="mt-8 h-96 animate-pulse rounded-xl bg-gray-200"></div>
                            }
                        >
                            <TabsContent value="roles">
                                <FacilityRolesSection
                                    onOpenDialog={(role) =>
                                        openRolesDialog(role)
                                    }
                                />
                            </TabsContent>
                            <TabsContent value="users">
                                <FacilityUsersSection
                                    onOpenDialog={(user) =>
                                        openUsersDialog(user)
                                    }
                                />
                            </TabsContent>
                        </Suspense>
                    </Tabs>
                </div>
            </div>

            {/* Role Add/Edit Dialog */}
            <FacilityUserRoleDialog
                open={openRoleDialog}
                onOpenChange={(open) => setOpenRoleDialog(open)}
                currentRole={currentRole}
                onChangeRolePermission={onChangeRolePermission}
                onSave={onSaveRole}
                isLoading={isCreatingRole || isUpdatingRole}
            />
            {/* User Add/Edit Dialog */}
            <FacilityUsersDialog
                open={openUserDialog}
                onOpenChange={(open) => setOpenUserDialog(open)}
                currentUser={currentUser}
                onSave={onSaveUser}
                isLoading={isCreatingUser || isUpdatingUser}
            />
        </div>
    );
}
