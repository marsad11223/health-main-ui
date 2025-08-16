import { z } from 'zod';

export const chpSchema = z.object({
    name: z.string().nonempty('Name Type is required'),
    cluster: z.string().nonempty('Cluster name is required'),
    idNumber: z.coerce.number({ required_error: 'ID Number is required' }),
    role: z.string().nonempty('Role is required'),
    phoneNumber: z.string().nonempty('Phone is required'),
    email: z.string().optional(),
    bankName: z.string().optional(),
    bankBranch: z.string().optional(),
    bankAccountName: z.string().optional(),
    bankAccountNumber: z.string().optional(),
});

export type CreateCHPPayload = z.infer<typeof chpSchema>;
export type CHP = {
    id: any;
    imageUrl?: string;
    createdAt: string;
} & CreateCHPPayload;
