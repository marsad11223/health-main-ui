import { z } from 'zod';

export const assetSchema = z.object({
    equipmentType: z.string().nonempty('Equipment Type is required'),
    equipmentName: z.string().nonempty('Equipment name is required'),
    startDate: z.string().nonempty('Date is required'),
    manufacturer: z.string().nonempty('Manufacturer is required'),
    serialNumber: z.string().nonempty('Serial number is required'),
    model: z.string().nonempty('Model is required'),
    equipmentMake: z.string().nonempty('Equipment make is required'),
    utilizationRate: z.string().optional(),
    purpose: z.string().optional(),
    utilizationType: z.string().optional(),
    status: z.string().optional(),
    healthPartner: z.string().optional(),
    facility: z.string().optional(),
});

export type CreateAssetPayload = z.infer<typeof assetSchema>;
export type Asset = { id: any } & CreateAssetPayload;
