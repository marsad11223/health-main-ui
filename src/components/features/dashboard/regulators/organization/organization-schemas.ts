import { z } from 'zod';

export const orgBioSchema = z.object({
    city: z.string({ required_error: 'City is required' }),
    postalAddress: z.string({ required_error: 'Postal address is required' }),
    streetAddress: z.string({ required_error: 'Street address is required' }),
    postalCode: z.string({ required_error: 'Postal code is required' }),
    phone: z.string({ required_error: 'Phone number is required' }),
    email: z.string({ required_error: 'Email is required' }).email(),
    website: z.string().url().optional(),
    directorName: z.string({ required_error: "Director's name is required" }),
    directorEmail: z
        .string({ required_error: "Director's email is required" })
        .email(),
    directorPhone: z.string({ required_error: "Director's phone is required" }),
    registrationNumber: z.string({
        required_error: 'Registration number is required',
    }),
    kra: z.string({ required_error: 'KRA pin is required' }),
});

export type OrgBioPayload = z.infer<typeof orgBioSchema>;

export type OrgBio = { id: any; directorDesignation: string } & OrgBioPayload;

export const personalBioSchema = z.object({
    name: z.string({ required_error: 'Name is required' }).nonempty(),
    phoneNumber: z.string({ required_error: 'Phone number is required' }),
    email: z.string().email().nonempty(),
});

export type PersonalBioPayload = z.infer<typeof personalBioSchema>;

export type PersonalBio = {
    id?: any;
    designation: string;
} & PersonalBioPayload;
