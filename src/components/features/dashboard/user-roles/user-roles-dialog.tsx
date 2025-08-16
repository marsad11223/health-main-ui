import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { FacilityUserRole, RolePermissions } from '@/types/types';
import { Separator } from '@/components/ui/separator';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import React, { useEffect } from 'react';

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    currentRole?: FacilityUserRole;
    onChangeRolePermission: (permission: RolePermissions) => void;
    onSave: (data: FormValues) => void;
    isLoading: boolean;
};

const roleSchema = z.object({
    name: z.string().min(1, 'Role name is required'),
    description: z.string().optional(),
    permissions: z.array(z.string()),
});

type FormValues = z.infer<typeof roleSchema>;

export default function FacilityUserRoleDialog({
    open,
    onOpenChange,
    currentRole,
    onChangeRolePermission,
    onSave,
    isLoading,
}: Props) {
    const form = useForm<FormValues>({
        resolver: zodResolver(roleSchema),
        defaultValues: {
            name: '',
            description: '',
            permissions: [],
        },
    });

    useEffect(() => {
        if (currentRole) {
            form.reset({
                name: currentRole.name || '',
                description: currentRole.description || '',
                permissions: currentRole.permissions || '',
            });
        }
    }, [currentRole, form.reset]);
    const { register, handleSubmit, setValue, control, watch } = form;
    const permissions = watch('permissions');

    const handlePermissionChange = (permission: RolePermissions) => {
        const updatedPermissions = permissions.includes(permission)
            ? permissions.filter((p) => p !== permission)
            : [...permissions, permission];

        setValue('permissions', updatedPermissions);
        onChangeRolePermission(permission);
    };

    const onSubmit = (data: FormValues) => {
        onSave(data);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-screen-lg">
                <Form {...form}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <DialogHeader>
                            <DialogTitle className="mb-3 text-sm font-semibold sm:font-bold">
                                View/Edit roles and its permissions
                            </DialogTitle>
                            <DialogDescription className="hidden">
                                Dialog box to View/Edit User Roles
                            </DialogDescription>
                            <div className="grid gap-2 rounded-lg border p-2 sm:p-5">
                                <FormField
                                    control={control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-default">
                                                Role Name
                                            </FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <div>
                                    <Label className="text-default">
                                        Description
                                    </Label>
                                    <Textarea
                                        {...register('description')}
                                        rows={4}
                                        className="resize-none"
                                    />
                                </div>
                                <div className="overflow-x-auto whitespace-nowrap">
                                    <Label>Role Permissions</Label>
                                    <div className="rounded-xl border">
                                        <Table className="min-w-[600px]">
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Admin</TableHead>
                                                    <TableHead>View</TableHead>
                                                    <TableHead>
                                                        Upload
                                                    </TableHead>
                                                    <TableHead>Edit</TableHead>
                                                    <TableHead>
                                                        Approve
                                                    </TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                <TableRow>
                                                    {(
                                                        [
                                                            'ADMIN',
                                                            'VIEW',
                                                            'UPDATE',
                                                            'EDIT',
                                                            'APPROVE',
                                                        ] as RolePermissions[]
                                                    ).map((perm) => (
                                                        <TableCell key={perm}>
                                                            <Switch
                                                                checked={permissions.includes(
                                                                    perm,
                                                                )}
                                                                onCheckedChange={() =>
                                                                    handlePermissionChange(
                                                                        perm,
                                                                    )
                                                                }
                                                            />
                                                        </TableCell>
                                                    ))}
                                                </TableRow>
                                            </TableBody>
                                        </Table>
                                    </div>
                                </div>
                            </div>
                        </DialogHeader>
                        <Separator className="my-5" />
                        <DialogFooter>
                            <div className="flex w-full justify-between">
                                <Button
                                    type="button"
                                    variant={'outline'}
                                    onClick={() => onOpenChange(false)}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit">
                                    {isLoading && (
                                        <Loader className="size-5 animate-spin" />
                                    )}
                                    <span>Save</span>
                                </Button>
                            </div>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
