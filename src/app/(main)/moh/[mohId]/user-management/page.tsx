'use client';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useState, lazy, Suspense, useEffect } from 'react';

import { FacilityUser, FacilityUserRole, RolePermissions } from '@/types/types';
import MohUsersDialog from './(components)/user-dialog';
import { useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import MohRoleDialog from './(components)/role-dialog';
import UserRoleTabs from '@/components/features/dashboard/user-roles/user-role-tabs';
import {
    useCreateMohRoleMutation,
    useUpdateMohRoleMutation,
} from '@/store/api-slices/moh/roles-api';
import {
    useCreateMohUserMutation,
    useUpdateMohUserMutation,
} from '@/store/api-slices/moh/users-api';
import { SearchInput } from '@/components/common/search-input';
const FacilityUsersSection = lazy(() => import('./(components)/user-section'));
const FacilityRolesSection = lazy(() => import('./(components)/role-section'));

const TABS = [
    { key: 'roles', value: 'Role Management' },
    { key: 'users', value: 'User Management' },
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

    // Role Mutations
    const [createRole, { isLoading: isCreatingRole }] =
        useCreateMohRoleMutation();
    const [updateRole, { isLoading: isUpdatingRole }] =
        useUpdateMohRoleMutation();

    // User Mutations
    const [createUser, { isLoading: isCreatingUser }] =
        useCreateMohUserMutation();
    const [updateUser, { isLoading: isUpdatingUser }] =
        useUpdateMohUserMutation();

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

    const onSaveUser = async () => {
        const user = currentUser;
        if (!user) return;
        console.log('Current User', currentUser);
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
                    {/* <Input
                        className="w-full bg-white"
                        placeholder="Search"
                        startIcon={Search}
                        onChange={(e) => setSearchInput(e.target.value)}
                        value={searchInput}
                    /> */}
                    <SearchInput
                        debounceTime={1000}
                        className="w-full bg-white"
                    />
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

                <div className="mt-4 flex items-end justify-between">
                    {/* Tabs */}
                    <UserRoleTabs activeTab={activeTab} tabs={TABS} />

                    <div className="hidden md:block">
                        <SearchInput
                            debounceTime={1000}
                            className="min-w-96 bg-white"
                        />
                    </div>
                </div>

                <Suspense
                    fallback={
                        <div className="mt-8 h-96 animate-pulse rounded-xl bg-gray-200"></div>
                    }
                >
                    {activeTab === 'roles' && (
                        <FacilityRolesSection
                            onOpenDialog={(role) => openRolesDialog(role)}
                        />
                    )}
                    {activeTab === 'users' && (
                        <FacilityUsersSection
                            onOpenDialog={(user) => openUsersDialog(user)}
                        />
                    )}
                </Suspense>
            </div>

            {/* Role Add/Edit Dialog */}
            <MohRoleDialog
                open={openRoleDialog}
                onOpenChange={(open) => setOpenRoleDialog(open)}
                currentRole={currentRole}
                onChangeRolePermission={onChangeRolePermission}
                onSave={onSaveRole}
                isLoading={isCreatingRole || isUpdatingRole}
            />
            {/* User Add/Edit Dialog */}
            <MohUsersDialog
                open={openUserDialog}
                onOpenChange={(open) => setOpenUserDialog(open)}
                currentUser={currentUser}
                setCurrentUser={setCurrentUser}
                onSave={onSaveUser}
                isLoading={isCreatingUser || isUpdatingUser}
            />
        </div>
    );
}
