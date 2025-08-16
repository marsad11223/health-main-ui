import { z } from 'zod';

export const birthNotificationSchema = z
    .object({
        firstName: z.string().nonempty("Child's first name is required"),
        surname: z.string().nonempty("Child's surname is required"),
        middleName: z.string().optional(),
        otherName: z.string().optional(),
        dateOfBirth: z.coerce.date({
            required_error: 'Date of Birth is required',
        }),
        sex: z.enum(['Male', 'Female'], {
            required_error: "Child's sex is required",
            invalid_type_error: 'Please select valid option',
        }),
        typeOfBirth: z.enum(['Single', 'Twin', 'Other'], {
            required_error: 'Type of Birth is required',
            invalid_type_error: 'Please select valid option',
        }),
        typeOfBirthOther: z.string().nullable().optional(), // required if other
        natureOfBirth: z
            .enum(['Born Alive', 'Born Dead'], {
                invalid_type_error: 'Please select valid option',
            })
            .optional(),
        placeOfBirth: z.string().nonempty('Place of Birth is required'),
        motherFirstName: z.string().nonempty("Mother's first name is required"),
        motherLastName: z.string().nonempty("Mother's last name is required"),
        onBehalfOf: z.enum(['Mother', 'Father', 'Guardian'], {
            required_error: 'Required',
            invalid_type_error: 'Please select valid option',
        }),
        idNumber: z.string().min(7, 'Should be at least 7 or more digits'),
        certifiedData: z.coerce.boolean({
            required_error: 'You must certify that the information is correct',
        }),
    })
    .refine(
        (data) => {
            if (data.typeOfBirth === 'Other' && !data.typeOfBirthOther) {
                return false;
            }
            data.typeOfBirthOther = null;
            return true;
        },
        {
            message: 'Specify type of birth',
            path: ['typeOfBirthOther'],
        },
    );

export type BirthNotificationPayload = z.infer<typeof birthNotificationSchema>;

export type BirthNotification = {
    id: any;
    serialNumber: string;
    createdAt: string;
    status: string;
} & BirthNotificationPayload;

export const SEX = ['Male', 'Female'];
export const TYPES_OF_BIRTH = ['Single', 'Twin', 'Other'];
export const NATURES_OF_BIRTH = ['Born Alive', 'Born Dead'];
export const ON_BEHALF_OF = ['Mother', 'Father', 'Guardian'];
