import { z } from 'zod';

export const mohLoginSchema = z.object({
    email: z
        .string({ message: 'Email is required' })
        .email('Invalid email address'),
});

export const professionalsLoginSchema = z.object({
    id: z.string({ message: 'id is required' }),
});

export const loginSchema = z.object({
    email: z
        .string({ message: 'Email is required' })
        .email('Invalid email address'),
    password: z
        .string({ message: 'Password is required' })
        .min(8, 'Password should be at least 8 characters long'),
});
export const licenseDetails = z.object({
    licenseNumber: z.string({ message: 'License Number is required' }),
    licensingBody: z.string({ message: 'Password is required' }),
});
export const idVarificationSchema = z.object({
    identification_number: z
        .string()
        .min(5, 'ID must be at least 5 characters long')
        .max(20, 'ID must be at most 20 characters long'),
    identification_type: z
        .string({ message: 'ID Type is required' })
        .nonempty('ID Type is required'),
    mode: z.string({ message: 'Mode is required' }).optional(),
    otp_record: z.string().optional(),
});

export const regulatorsActivationSchema = z.object({
    id: z
        .string({ message: 'ID Number is required' })
        .min(3, 'ID Number should be at least 3 characters long'),
    phone: z
        .string({ message: 'Phone number is required' })
        .min(11, 'Phone Number should be at least 11 characters long')
        .regex(/^\+?2547\d{8}$/, 'Phone number must be a valid mobile number'),
});

export const setPasswordSchema = z
    .object({
        password: z.string().min(6, 'Password must be at least 6 characters'),
        confirmPassword: z.string(),
    })
    .refine((data: any) => data.password === data.confirmPassword, {
        message: 'Please make sure your passwords match',
        path: ['confirmPassword'],
    });

export const CHPBankFormSchema = z.object({
    id: z.number().optional().nullable(),
    bankName: z.string().min(2, 'Bank Name must be at least 2 characters'),
    branchName: z.string().min(2, 'Branch Name must be at least 2 characters'),
    accountName: z
        .string()
        .min(2, 'Account Name must be at least 2 characters'),
    accountNumber: z
        .string()
        .min(4, 'Account Number must be at least 4 characters'),
});

export const departmentsSchema = z.object({
    id: z.number().optional().nullable(),
    departmentName: z.string().min(1, 'Department name is required'),
    description: z.string().min(1, 'Description is required'),
});

// // Define validation schema with Zod
export const formSchema = z.object({
    name: z.string().min(3, 'Facility Name is required'),
    facilityType: z.string().min(3),
    kephLevel: z.string().min(1),
    owner: z.string().min(3),
    category: z.string().min(3),
    registrationNumber: z.string().min(5),
    administrator: z.string().min(3),
    address: z.string().min(3),
    phoneNumber: z.string().regex(/^\d{10}$/, 'Phone Number must be 10 digits'),
    email: z.string().email('Invalid email format'),
    website: z.string().url('Invalid website URL'),
    departments: z.any(),
    services: z.any(),
    document: z.any(),
    administerName: z.string().min(3),
    administerEmail: z.string().email('Invalid email format'),
    administerPhone: z
        .string()
        .regex(/^\d{10}$/, 'Phone Number must be 10 digits'),
    licenseNumber: z.string().min(3),
    licenseType: z.string().min(3),
    licenseFees: z.string().min(1),
    licenseExpiryDate: z.string().optional(),
    banks: z.array(CHPBankFormSchema).min(1, 'At least one bank is required'),
    dateIssued: z.string().optional(),
});

export const resetPasswordSchema = z.object({
    email: z
        .string({ message: 'Email is required' })
        .email('Invalid email address'),
});

export const personalBioSchema = z.object({
    name: z.string({ message: 'Name is required' }),
    email: z
        .string({ message: 'Email is required' })
        .email('Invalid email address'),
    phoneNumber: z
        .string({ message: 'Phone number is required' })
        .min(11, 'Phone number is invalid')
        .regex(/^\+?2547\d{8}$/, 'Phone number must be a valid mobile number'),
    designation: z.string({ message: 'Designation must be a string' }),
});

export const registrationSchema = z
    .object({
        organizationName: z
            .string()
            .min(1, 'Organization name cannot be empty'),
        head_office: z.string({ message: 'head office must be a string' }),
        official_phone_number: z
            .string()
            .min(11, 'Phone number is invalid')
            .regex(
                /^\+?2547\d{8}$/,
                'Phone number must be a valid mobile number',
            ),
        official_email: z.string().email('Invalid email address'),
        registration_number: z.string({
            message: 'Registration number is required',
        }),
        custom_has_regions: z.boolean().default(false),

        address: z.string({ message: 'address must be a string' }),
        firstName: z.string({ message: 'First name must be a string' }),
        middleName: z.string({ message: 'Middle name must be a string' }),
        lastName: z.string({ message: 'Last name must be a string' }),
        designation: z.string({ message: 'Designation must be a string' }),
        gender: z.string({
            message: 'Gender is required',
        }),
        date_of_birth: z.date({
            message: 'Date of birth is required',
        }),
        phoneNumber: z
            .string()
            .min(11, 'Phone number is invalid')
            .regex(
                /^\+?2547\d{8}$/,
                'Phone number must be a valid mobile number',
            ),
        username: z.string().email('Invalid email address'),
        isAdmin: z.boolean().default(false),
        // emailAddress: z
        //     .string({ message: 'Email is required' })
        //     .email('Invalid email address'),
        secondaryFirstName: z.string().optional(),
        secondaryRole: z.string().optional(),
        secondaryPhoneNumber: z.string().optional(),
        secondaryEmail: z.string().optional(),
        secondaryLastName: z.string().optional(),
        clientId: z.string({ message: 'Client ID is required' }),

        password: z
            .string()
            .min(8, 'Password must be at least 8 characters')
            .max(16, 'Password must be at most 16 characters')
            .refine((val) => /[A-Z]/.test(val), {
                message: 'Password must contain at least one uppercase letter',
            })
            .refine((val) => /[0-9]/.test(val), {
                message: 'Password must contain at least one numeric character',
            })
            .refine(
                (val) =>
                    /[!@#$%^&*(),.?":{}|<>_+=\-\\[\]\/`~;'€£₹§±§*]/.test(val),
                {
                    message:
                        'Password must contain at least one special character',
                },
            ),

        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        path: ['confirmPassword'],
        message: 'Passwords do not match',
    })
    .superRefine((data, ctx) => {
        if (data.isAdmin) {
            if (!data.secondaryFirstName) {
                ctx.addIssue({
                    path: ['secondaryFirstName'],
                    code: z.ZodIssueCode.custom,
                    message: ' Name is required when isAdmin is true',
                });
            }
            if (!data.secondaryRole) {
                ctx.addIssue({
                    path: ['secondaryRole'],
                    code: z.ZodIssueCode.custom,
                    message: ' Designation is required when isAdmin is true',
                });
            }
            if (!data.secondaryPhoneNumber) {
                ctx.addIssue({
                    path: ['secondaryPhoneNumber'],
                    code: z.ZodIssueCode.custom,
                    message: 'Phone number is required when isAdmin is true',
                });
            }
            if (!data.secondaryEmail) {
                ctx.addIssue({
                    path: ['secondaryEmail'],
                    code: z.ZodIssueCode.custom,
                    message: 'Email is required when isAdmin is true',
                });
            }
        }
    });

export const organizationProfileSchema = z.object({
    username: z.string({ message: 'Name must be a string' }).min(3),
    organizationName: z
        .string({
            message: 'Organization name must be a string',
        })
        .min(5),
    headOffice: z.string({ message: 'head office must be a string' }).min(10),
    address: z.string({ message: 'address must be a string' }).min(10),
    facilityAdminName: z.string({ message: 'name is required' }).min(3),
    facilityAdminDesignation: z.string({
        message: 'Designation is required',
    }),
    facilityAdminPhoneNumber: z
        .string({ message: 'Phone number is required' })
        .min(11, 'Phone number is invalid')
        .regex(/^\+?2547\d{8}$/, 'Phone number must be a valid mobile number'),
    facilityAdminEmailAddress: z
        .string({ message: 'Email is required' })
        .email('Invalid email address'),
    contactPersonName: z.string({ message: 'name is required' }).min(3),
    contactPersonDesignation: z.string({
        message: 'Designation is required',
    }),
    contactPersonPhoneNumber: z
        .string({ message: 'Phone number is required' })
        .min(11, 'Phone number is invalid')
        .regex(/^\+?2547\d{8}$/, 'Phone number must be a valid mobile number'),
    contactPersonEmailAddress: z
        .string({ message: 'Email is required' })
        .email('Invalid email address'),
    passwordLink: z
        .boolean({ message: 'Password link checked is required' })
        .optional(),
    emailConfirmation: z
        .boolean({ message: 'Email confirmation checked is required' })
        .optional(),
});

export const servicePointsSchema = z.object({
    id: z.number().optional().nullable(),
    servicePointName: z.string().min(1, 'Service Point name is required'),
    department: z.string().min(1, 'department is required'),
    numberofStations: z.string().min(1, 'Number of Stations is required'),
    numberofShifts: z
        .string()
        .min(1, 'Number of Shifts is required')
        .optional(),
    shifts: z.enum(['yes', 'no']),
});

export const serviceOfferedSchema = z.object({
    id: z.number().optional().nullable(),
    services: z.string().min(1, 'Services is required'),
    servicePoint: z.string().min(1, 'Serice Points is required'),
    numberofStations: z.string().min(1, 'Number of Stations is required'),
});

export const contactsSchema = z.object({
    id: z.number().optional().nullable(),
    contactName: z.string().min(1, 'Name is required'),
    phoneNumber: z.string().min(1, 'Phone Number is required'),
});

export const employeeDetailsSchema = z.object({
    name: z
        .string({ message: 'Organization name must be a string' })
        .min(1, 'Organization name cannot be empty'),
    assignedFacility: z
        .string({ message: 'Assigned Facility must be a string' })
        .min(1, 'Assigned Facility cannot be empty'),
    emailAddress: z
        .string({ message: 'Email is required' })
        .email('Invalid email address'),
    phoneNumber: z
        .string({ message: 'Phone number is required' })
        .min(11, 'Phone number is invalid')
        .regex(/^\+?2547\d{8}$/, 'Phone number must be a valid mobile number'),
    idNumber: z
        .string({ message: 'Id number is required' })
        .min(1, 'Id number cannot be empty'),
    countryofResidence: z
        .string({ message: 'Country of Residence is required' })
        .min(1, 'Country of Residence cannot be empty'),
    nationality: z
        .string({ message: 'Nationality is required' })
        .min(1, 'Nationality cannot be empty'),
    county: z
        .string({ message: 'County is required' })
        .min(1, 'County cannot be empty'),
    categoryOfPractice: z
        .string({ message: 'Category of Practice is required' })
        .min(1, 'Category of Practice cannot be empty'),
    instituteOfGraduation: z
        .string({ message: 'Institute of Graduation is required' })
        .min(1, 'Institute of Graduation cannot be empty'),
    degree: z
        .string({ message: 'Degree is required' })
        .min(1, 'Degree cannot be empty'),
    placeOfPractice: z
        .string({ message: 'Place of Practice is required' })
        .min(1, 'Place of Practice cannot be empty'),
    license: z
        .string({ message: 'License is required' })
        .min(1, 'License cannot be empty'),
    licenseFeesPaid: z
        .string({ message: 'License Fees Paid is required' })
        .min(1, 'License Fees Paid cannot be empty'),
    licenseType: z
        .string({ message: 'License Type is required' })
        .min(1, 'License Type cannot be empty'),
    expiryDate: z
        .string({ message: 'Expiry Date is required' })
        .min(1, 'Expiry Date cannot be empty'),
    dateOfIssuance: z
        .string({ message: 'Date of Issuance is required' })
        .min(1, 'Date of Issuance cannot be empty'),
    comment: z.string({ message: 'Comment must be a valid string' }).optional(),
    servicePoints: z
        .array(servicePointsSchema)
        .min(1, { message: 'At least one Bank is required' }) // Ensures at least one object in the array
        .optional(),
    address: z.string().optional(),
});

export const employeeAssetsSchema = z.object({
    id: z.number().optional().nullable(),
    facilityName: z.string().min(1, 'Facility Name is required'),
    facilityType: z.string().min(1, 'Facility Type is required'),
    kephLevel: z.string().min(1, 'Add a KEPH Level'),
    startDate: z.string().min(1, 'Date is Required'),
});
export const rolesSchema = z.object({
    id: z.number().optional().nullable(),
    role: z.string().min(1, 'Role is required'),
});
export const ownerEmployeeDetailsSchema = z.object({
    name: z
        .string({ message: 'Organization name must be a string' })
        .min(1, 'Organization name cannot be empty'),
    emailAddress: z
        .string({ message: 'Email is required' })
        .email('Invalid email address'),
    phoneNumber: z
        .string({ message: 'Phone number is required' })
        .min(11, 'Phone number is invalid')
        .regex(/^\+?2547\d{8}$/, 'Phone number must be a valid mobile number'),
    idNumber: z
        .string({ message: 'Id number is required' })
        .min(1, 'Id number cannot be empty'),
    countryofResidence: z
        .string({ message: 'Country of Residence is required' })
        .min(1, 'Country of Residence cannot be empty'),
    nationality: z
        .string({ message: 'Nationality is required' })
        .min(1, 'Nationality cannot be empty'),
    county: z
        .string({ message: 'County is required' })
        .min(1, 'County cannot be empty'),
    categoryOfPractice: z
        .string({ message: 'Category of Practice is required' })
        .min(1, 'Category of Practice cannot be empty'),
    instituteOfGraduation: z
        .string({ message: 'Institute of Graduation is required' })
        .min(1, 'Institute of Graduation cannot be empty'),
    degree: z
        .string({ message: 'Degree is required' })
        .min(1, 'Degree cannot be empty'),
    placeOfPractice: z
        .string({ message: 'Place of Practice is required' })
        .min(1, 'Place of Practice cannot be empty'),
    license: z
        .string({ message: 'License is required' })
        .min(1, 'License cannot be empty'),
    licenseFeesPaid: z
        .string({ message: 'License Fees Paid is required' })
        .min(1, 'License Fees Paid cannot be empty'),
    licenseType: z
        .string({ message: 'License Type is required' })
        .min(1, 'License Type cannot be empty'),
    expiryDate: z
        .string({ message: 'Expiry Date is required' })
        .min(1, 'Expiry Date cannot be empty'),
    dateOfIssuance: z
        .string({ message: 'Date of Issuance is required' })
        .min(1, 'Date of Issuance cannot be empty'),

    facility: z
        .array(employeeAssetsSchema)
        .min(1, { message: 'At least one facility is required' }) // Ensures at least one object in the array
        .optional(),
    roles: z
        .array(rolesSchema)
        .min(1, { message: 'At least one role is required' })
        .optional(),
});

export const healthProfessionalSchema = z.object({
    idNumber: z.string().min(1, 'ID Number is required'),
    licenseNumber: z.string().min(1, 'License Number is required'),
});

export const claimDetailsSchema = z.object({
    name: z.string({ message: 'Organization name must be a string' }),
    facilityLevel: z.string({ message: 'Facility Level must be a string' }),
    facilityCode: z.string({ message: 'Facility Code must be a string' }),
    providerLicense: z.string({ message: 'Provider License is required' }),
    type: z.string({ message: 'Type is required' }),
    beneficiary: z.string({ message: 'Beneficiary is required' }),
    patientName: z.string({ message: 'Patient Name is required' }),
    gender: z.string({ message: 'Gender is required' }),
    birthDate: z.string({ message: 'Birth Date is required' }),
    shaNumber: z.string({ message: 'SHA Number is required' }),
    phone: z.string({ message: 'Phone number is required' }),
    nationalId: z.string({ message: 'National ID is required' }),
    claimId: z.string({ message: 'Claim ID is required' }),
    claimType: z.string({ message: 'Claim Type is required' }),
    subType: z.string({ message: 'Sub Type is required' }),
    priority: z.string({ message: 'Priority is required' }),
    provider: z.string({ message: 'Provider is required' }),
    creationDate: z.string({ message: 'Creation Date is required' }),
    from: z.string({ message: 'From Date is required' }),
    to: z.string({ message: 'To Date is required' }),
    totalAmount: z.string({ message: 'Total Amount is required' }),
    category: z.string({ message: 'Category is required' }),
    primaryDiagnosis: z.string({ message: 'Primary Diagnosis is required' }),
    secondaryDiagnosis: z.string({
        message: 'Secondary Diagnosis is required',
    }),
    providerInvoiceNumber: z.string({
        message: 'Provider Invoice Number is required',
    }),
    invoiceDate: z.string({ message: 'Invoice Date is required' }),
    invoiceAmount: z.string({ message: 'Invoice Amount is required' }),
    patientShare: z.string({ message: 'Patient Share is required' }),
    patientInvoiceIdentifier: z.string({
        message: 'Patient Invoice Identifier is required',
    }),
    comment: z.string({ message: 'Comment must be a valid string' }).optional(),
});

export const paymentDetailsSchema = z.object({
    name: z.string({ message: 'Organization name must be a string' }),
    facilityLevel: z.string({ message: 'Facility Level must be a string' }),
    facilityCode: z.string({ message: 'Facility Code must be a string' }),
    providerLicense: z.string({ message: 'Provider License is required' }),
    type: z.string({ message: 'Type is required' }),
    beneficiary: z.string({ message: 'Beneficiary is required' }),
    patientName: z.string({ message: 'Patient Name is required' }),
    gender: z.string({ message: 'Gender is required' }),
    birthDate: z.string({ message: 'Birth Date is required' }),
    shaNumber: z.string({ message: 'SHA Number is required' }),
    phone: z.string({ message: 'Phone number is required' }),
    nationalId: z.string({ message: 'National ID is required' }),
    paymentId: z.string({ message: 'Payment ID is required' }),
    invoiceNumber: z.string({ message: 'Invoice Number is required' }),
    amount: z.string({ message: 'amount is required' }),
    paymentMethod: z.string({ message: 'Payment Method is required' }),
    paymentDate: z.string({ message: 'Payment Date is required' }),
});

export const addAccountSchema = z.object({
    paymentMethod: z.string({ message: 'Payment method is required' }),
    phone: z
        .string()
        .min(10, 'Phone Number must be at least 10 digits')
        .regex(/^\d+$/, 'Phone Number must contain only numbers'),
});

export const bankAccountSchema = z.object({
    paymentMethod: z.string({ required_error: 'Payment method is required' }),
    branchName: z
        .string({ required_error: 'Branch Name is required' })
        .min(1, 'Branch Name cannot be empty'),
    accountNumber: z
        .string({ required_error: 'Account Number is required' })
        .min(1, 'Account Number cannot be empty'),
    bankName: z
        .string({ required_error: 'Bank Name is required' })
        .min(1, 'Bank Name cannot be empty'),
    accountName: z
        .string({ required_error: 'Account Name is required' })
        .min(1, 'Account Name cannot be empty'),
});

export const afyaPayPaymentSchema = z.object({
    paymentMethod: z.string({ message: 'Payment method is required' }),
    date: z.date({ required_error: 'Date is required' }),
    cvv: z
        .string({ message: 'cvv is required' })
        .min(3, 'cvv should be at least 3 numbers'),
    cardName: z.string().nonempty({ message: 'Card Name is required' }),
    cardNumber: z.string().nonempty({ message: 'Card Number is required' }),
});

export const afyaPayTopupSchema = z.object({
    bankAccount: z
        .string({ message: 'Bank account is required' })
        .min(1, 'Bank account cannot be empty'),
    amount: z
        .string({ message: 'Amount is required' })
        .min(1, 'Amount cannot be empty'),
});

export const CHPFormSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    idNumber: z
        .string()
        .min(1, 'ID Number is required')
        .regex(/^\d+$/, 'ID Number must contain only numbers'), // Ensures only numbers

    phoneNumber: z
        .string()
        .min(10, 'Phone Number must be at least 10 digits')
        .regex(/^\d+$/, 'Phone Number must contain only numbers'), // Ensures only numbers

    email: z.string().email('Invalid email format').optional(),
    cluster: z.string().min(1, 'Please select a cluster'),
    isSupervisor: z.boolean(),
    banks: z
        .array(CHPBankFormSchema)
        .min(1, { message: 'At least one Bank is required' }) // Ensures at least one object in the array
        .optional(),
});

export const afyaPaySettingsSchema = z.object({
    name: z
        .string({ message: 'Name is required' })
        .min(1, 'Name cannot be empty'),
    profession: z.string({ message: 'Profession is required' }),
    paymentMethod: z.string({ message: 'Payment method is required' }),
    walletPin: z.string({ message: 'Wallet Pin is required' }),
    emails: z
        .array(
            z
                .string({ message: 'Email is required' })
                .email('Invalid email address'),
        )
        .min(1, 'At least one email is required'),
    designation: z.string({ message: 'Designation is required' }),
    streetAddress: z.string({ message: 'Street Address is required' }),
    city: z.string({ message: 'City is required' }),
    county: z
        .string({ message: 'County is required' })
        .min(1, 'County name cannot be empty'),
    countyNumber: z.string({ message: 'County number is required' }),
    nationality: z.string({ message: 'Nationality is required' }),
});

export const createRegulatorsSettingsSchema = (activeTab: number) => {
    // Base schema with mandatory fields
    const baseSchema = z.object({
        licenseName: z
            .string()
            .nonempty({ message: 'License name is required' }),
        description: z
            .string()
            .nonempty({ message: 'Description is required' }),
        duration: z
            .string()
            .nonempty({ message: 'Duration is required' })
            .optional(),
        licenseFees: z
            .string()
            .nonempty({ message: 'License fees is required' })
            .transform((val) => parseFloat(val)) // Transform to number
            .refine((val) => !isNaN(val) && val > 0, {
                message: 'License fees must be a positive number',
            }),
        durationType: z
            .string()
            .nonempty({ message: 'Duration type is required' })
            .optional(),
        renewable: z.boolean().optional(),
    });

    if (activeTab === 0) {
        return baseSchema.extend({
            selectCader: z
                .array(z.string())
                .nonempty({ message: 'Select cader is required' }),
            qualification: z
                .string()
                .nonempty({ message: 'Qualification is required' }),
        });
    }

    if (activeTab === 1) {
        return baseSchema.extend({
            facilitylevel: z
                .string()
                .nonempty({ message: 'Select Facility is required' })
                .optional(),
            // other fields can be set to optional if needed
        });
    }

    return baseSchema; // Default case
};

// Schema Validation using Zod
export const requisitionSchema = z.object({
    requisitionNumber: z.string().min(1, 'Requisition Number is required'),
    description: z.string().optional(),
    requisitionDate: z.string().min(1, 'Requisition Date is required'),
    facilityCode: z.string().min(1, 'Facility code is required'),
    facilityName: z.string().min(1, 'Facility Name is required'),
    itemName: z.string().min(1, 'Item Name is required'),
    itemDescription: z.string().optional(),
    itemQuantity: z.coerce.number(),
    comment: z.string().optional(),
});

export const cadresformSchema = z.object({
    cadreName: z.string().min(2, 'Cadre Name must be at least 2 characters'),
    qualifications: z
        .string()
        .min(2, 'Qualifications must be at least 2 characters'),
    licensing: z.string().min(1, 'Please select a license'),
});

// TODO: Uncomment this to add custom validation
// .superRefine(({ shifts, numberofShifts }, ctx) => {
//     if (shifts === 'yes' && !numberofShifts) {
//         return ctx.addIssue({
//             code: z.ZodIssueCode.custom,
//             message: 'Number of shifts is required',
//             path: ['numberofShifts'],
//         });
//     }
//     return {};
// });

export const mohRegulatorSchema = z.object({
    regulatoryBodyName: z.string().min(2, 'Regulatory body name is required'),
    city: z.string().min(2, 'City is required'),
    streetAddress: z.string().min(5, 'Street address is required'),
    postalAddress: z.string().min(5, 'Postal address is required'),
    postalCode: z.string().regex(/^\d{5,6}$/, 'Invalid postal code'), // Assuming 5-6 digit postal codes
    phoneNumber: z
        .string({ message: 'Phone number is required' })
        .min(11, 'Phone number is invalid')
        .regex(/^\+?2547\d{8}$/, 'Phone number must be a valid mobile number'),
    emailAddress: z.string().email('Invalid email address'),
    website: z.string().url('Invalid website URL').optional(), // Optional field
    directorName: z.string().min(2, 'Director name is required'),
    directorEmail: z.string().email('Invalid director email'),
    directorPhone: z
        .string({ message: 'Phone number is required' })
        .min(11, 'Phone number is invalid')
        .regex(/^\+?2547\d{8}$/, 'Phone number must be a valid mobile number'),
    registrationNumber: z.string().min(3, 'Registration number is required'),
    kraPin: z.string().min(5, 'KRA PIN is required'),
    adminName: z.string().min(2, 'Admin name is required'),
    adminDesignation: z.string().min(2, 'Admin designation is required'),
    adminEmail: z.string().email('Invalid admin email'),
    adminPhone: z
        .string()
        .regex(/^(\+\d{1,3})?\d{10}$/, 'Invalid admin phone number'),
});

// Define schema for validation
export const healthFacilityLicenseFormSchema = z.object({
    // Facility Details
    facilityName: z.string().min(3, { message: 'Facility name is required' }),
    facilityAddress: z.string().min(3, { message: 'Address is required' }),
    facilityType: z.string().min(1, { message: 'Facility type is required' }),
    facilityClassification: z
        .string()
        .min(1, { message: 'Classification is required' }),
    phoneNumber: z
        .string()
        .regex(/^\d{10}$/, { message: 'Phone number must be 10 digits' }),
    email: z.string().email({ message: 'Invalid email address' }),
    website: z
        .string()
        .url({ message: 'Invalid website URL' })
        .optional()
        .or(z.literal('')),
    owner: z.string().min(1, { message: 'Owner information is required' }),
    category: z.string().min(1, { message: 'Category is required' }),
    registrationNumber: z
        .string()
        .min(1, { message: 'Registration number is required' }),

    // License Details
    licenseNumber: z.string().min(1, { message: 'License number is required' }),
    licenseFee: z.coerce
        .number()
        .nonnegative({ message: 'License fee must be a positive number' }),
    licenseType: z.string().min(1, { message: 'License type is required' }),
    expiryDate: z.date({ required_error: 'Expiry date is required' }),
    issueDate: z.date({ required_error: 'Issue date is required' }),
    documentFile: z.any().optional(),
});

// Define the form schema with validation rules
export const ProfessionalsPersonalBio = z.object({
    // Personal Details
    name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
    address: z.string().min(5, { message: 'Please enter a valid address.' }),
    email: z.string().email({ message: 'Please enter a valid email address.' }),
    phone: z
        .string()
        .min(10, { message: 'Please enter a valid phone number.' }),
    idNumber: z.string().min(5, { message: 'ID number is required.' }),
    country: z.string().min(2, { message: 'Country is required.' }),
    nationality: z.string().min(2, { message: 'Nationality is required.' }),
    county: z.string().min(2, { message: 'County is required.' }),

    // Professional Details
    category: z
        .string()
        .min(2, { message: 'Category of practice is required.' }),
    expertise: z.string().min(2, { message: 'Area of expertise is required.' }),
    degree: z.string().min(2, { message: 'Degree is required.' }),
    institution: z.string().min(2, { message: 'Institution is required.' }),
    workplace: z
        .string()
        .min(2, { message: 'Current place of practice is required.' }),
    experience: z.string().min(2, { message: 'Work experience is required.' }),
});

// shift schemas
export const createShiftSchema = z.object({
    department: z.coerce
        .number()
        .int()
        .min(1, { message: 'Department is required' }),
    startTime: z.string().nonempty({ message: 'Start time name is required' }),
    startDate: z.string().date('Start date is required'),
    endTime: z.string().nonempty({ message: 'End time is required' }),
    endDate: z.string().date('End date required'),
    assignees: z
        .array(z.coerce.number())
        .min(1, { message: 'At least one assignee is required' }),
    shiftNote: z.string().nonempty({ message: 'Note is required' }),
});

export const organizationSchema = z.object({
    organizationName: z.string().min(1),
    city: z.string().min(1),
    streetAddress: z.string().min(1),
    postalAddress: z.string().min(1),
    postalCode: z.string().min(1),
    phone: z.string().min(1),
    email: z.string().email(),
    website: z.string().url(),
    directorName: z.string().min(1),
    directorEmail: z.string().email(),
    directorNumber: z.string().min(1),
    registrationNumber: z.string().min(1),
    kraPin: z.string().min(1),
});

export const FacilityVerifySchema = z
    .object({
        isRegistered: z.enum(['yes', 'no'], {
            required_error:
                'Please select if the facility is already registered.',
        }),
        identificationType: z.string().min(1, {
            message: 'Please select an identification type.',
        }),
        identificationNumber: z.string().optional(),
    })
    .refine(
        (data) =>
            data.isRegistered === 'no' ||
            (data.identificationNumber &&
                data.identificationNumber?.length >= 5),
        {
            message: 'Identification Number must be at least 5 characters',
            path: ['identificationNumber'],
        },
    );

export const configureAssetFormSchema = z.object({
    assetCategory: z.string().nonempty('Asset Category is required'),
    equipmentType: z.string().nonempty('Equipment Type is required'),
    purchaseDate: z.string().nonempty('Date of Purchase is required'),
    purchasePrice: z.string().nonempty('Asset Purchase Price is required'),
    serialNumber: z.string().nonempty('Serial Number is required'),
    equipmentName: z.string().nonempty('Equipment Name is required'),
    model: z.string().nonempty('Model is required'),
    manufacturer: z.string().nonempty('Manufacturer is required'),
    brand: z.string().nonempty('Brand/Make is required'),
    purpose: z.string().nonempty('Purpose is required'),
    assignFacility: z.string().nonempty('Facility assignment is required'),
    maintenanceRequired: z
        .string()
        .nonempty('Maintenance Required is required'),
    activatePay: z.string().nonempty('Pay for Service status is required'),
    depreciation: z.string().nonempty('Depreciation setting is required'),
    notes: z.string().optional(),
    maintenanceType: z.string().nonempty('Maintenance Type is required'),
    frequency: z.string().nonempty('Frequency is required'),
    reminder: z.string().nonempty('Reminder is required'),
    utilizationType: z.string().nonempty('Frequency is required'),
    duration: z.string().nonempty('Frequency is required'),
    rate: z.string().nonempty('Rate is required'),
    depreciationRate: z.string().nonempty('Depreciation Rate is required '),
    lifeSpan: z.string().nonempty('Life Span is required'),
    salvageValue: z.string().nonempty('Salvage Value is required'),
});
export const getFormSchema = (facilityType: 'public' | 'private') => {
    const commonFields = {
        town: z.string().min(1, 'Town is required'),
        postalAddress: z.string().min(1, 'Postal Address is required'),
        physicalAddress: z.string().min(1, 'Physical Address is required'),
        facilityAgent: z.string().min(1, 'Facility Agent is required'),
        applicantName: z.string().min(1, 'Applicant Name is required'),
        applicantId: z.string().min(1, 'Applicant ID is required'),
        userPhone: z.string().min(1, 'User Phone is required'),
        userEmail: z.string().email('Invalid email'),
        last_modified: z.string().min(1, 'Last modified is required'),
        BedCapacity: z.string().min(1, 'Bed Capacity is required'),
        AdministerName: z.string().min(1, 'Administer Name is required'),
        administerEmail: z.string().email('Invalid email'),
        administerPhone: z.string().min(1, 'Administer Phone is required'),
        administerId: z.string().min(1, 'Administer ID is required'),
        banks: CHPBankFormSchema.array().min(1, {
            message: 'At least one bank account is required',
        }),
        services: servicePointsSchema.array().min(1, {
            message: 'At least one service point is required',
        }),
        serviceOffered: serviceOfferedSchema.array().min(1, {
            message: 'At least one service offered is required',
        }),
        contacts: contactsSchema.array().min(1, {
            message: 'At least one contact is required',
        }),
        departments: departmentsSchema.array().min(1, {
            message: 'At least one department is required',
        }),
    };

    if (facilityType === 'private') {
        return z.object({
            regions: z.string().min(1, 'Region is required'),
            county: z.string().optional(),
            subCounty: z.string().optional(),
            ...commonFields,
        });
    } else {
        return z.object({
            county: z.string().min(1, 'County is required'),
            subCounty: z.string().min(1, 'Sub-County is required'),
            regions: z.string().optional(),
            ...commonFields,
        });
    }
};
export const AddAssetSchema = z.object({
    assetName: z.string().min(1, 'Nmae is required'),
    serialNumber: z.string().min(1, 'Serial Number is required'),
    partNumber: z.string().min(1, 'Part Number is required'),
    professional: z.string().min(1, 'Professional is required'),
    department: z.string().min(1, 'Department is required'),
    servicePoint: z.string().min(1, 'Service Point is required'),
    //document: z
    //    .any()
    //    .refine(
    //        (file) => file?.[0]?.type === 'application/pdf',
    //        'Only PDF files are allowed',
    //    ),
});
export const rmaSchema = z.object({
    serialNumber: z.string().min(1, 'Serial Number is required'),
    equipmentName: z.string().min(1, 'Equipment Name is required'),
    equipmentModel: z.string().min(1, 'Equipment Model is required'),
    equipmentBrand: z.string().min(1, 'Equipment Brand is required'),
    applicantName: z.string().min(1, 'Applicant Name is required'),
    dateofPurchase: z.string().min(1, 'Date of Purchase is required'),
    assetPurchasePrice: z.string().min(1, 'Asset Purchase Price is required'),
    manufacturer: z.string().min(1, 'Manufacturer is required'),
    equipmentPurpose: z.string().min(1, 'Equipment Purpose is required'),
    dateFaultDetected: z.string().min(1, 'Date Fault Detected is required'),
    priority: z.string().min(1, 'Priority is required'),
    expectedSLA: z.string().min(1, 'Expected SLA is required'),
    nextBusinessDay: z.string().min(1, 'Next Business Day is required'),
    operations: z.string().min(1, 'Operations is required'),
    fault: z.string().min(1, 'Fault is required'),
    evidence: z.any().optional(),
});
export type GetFormSchemaType = z.infer<ReturnType<typeof getFormSchema>>;
export type ContactsTypes = z.infer<typeof contactsSchema>;
export type RMASchema = z.infer<typeof rmaSchema>;
export type FacilityVerify = z.infer<typeof FacilityVerifySchema>;

export type ConfigureAssetFormType = z.infer<typeof configureAssetFormSchema>;
export type AddAssetSchemaType = z.infer<typeof AddAssetSchema>;
export type ProfessionalBioFormValues = z.infer<
    typeof ProfessionalsPersonalBio
>;
export type IdVarificationSchema = z.infer<typeof idVarificationSchema>;

export type CreateShiftPayload = z.infer<typeof createShiftSchema>;

export type Shift = { id: any } & CreateShiftPayload;
export type OrganizationProfile = z.infer<typeof organizationSchema>;
export type LoginSchema = z.infer<typeof loginSchema>;
export type LicenseDetails = z.infer<typeof licenseDetails>;
export type MohLoginSchema = z.infer<typeof mohLoginSchema>;
export type ProfessionalsLoginSchema = z.infer<typeof professionalsLoginSchema>;
export type EmployeeDetailsSchema = z.infer<typeof employeeDetailsSchema>;

export type RolesSchema = z.infer<typeof rolesSchema>;
export type OwnerEmployeeAssetsSchema = z.infer<
    typeof ownerEmployeeDetailsSchema
>;
export type ClaimDetailsSchema = z.infer<typeof claimDetailsSchema>;
export type PaymentDetailsSchema = z.infer<typeof paymentDetailsSchema>;
export type RegulatorsActivationSchema = z.infer<
    typeof regulatorsActivationSchema
>;
export type SetPasswordSchema = z.infer<typeof setPasswordSchema>;
export type AfyaPaySettingsSchema = z.infer<typeof afyaPaySettingsSchema>;
export type AfyaPayPaymentSchema = z.infer<typeof afyaPayPaymentSchema>;
export type BankAccountSchema = z.infer<typeof bankAccountSchema>;
export type AddAccountSchema = z.infer<typeof addAccountSchema>;
export type AfyaPayTopupSchema = z.infer<typeof afyaPayTopupSchema>;
export type RegistrationSchema = z.infer<typeof registrationSchema>;
export type OrganizationProfileSchema = z.infer<
    typeof organizationProfileSchema
>;
export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>;
export type RegulatorsSettingsSchema = ReturnType<
    typeof createRegulatorsSettingsSchema
>;
export type PersonalBioSchema = z.infer<typeof personalBioSchema>;
export type RequisitionSchema = z.infer<typeof requisitionSchema>;
export type ServicePointsSchema = z.infer<typeof servicePointsSchema>;
export type ServiceOffered = z.infer<typeof serviceOfferedSchema>;

export type FacilityOwnerFacility = z.infer<typeof formSchema>;
export type CHPBankForm = z.infer<typeof CHPBankFormSchema>;
export type ServicePointsForm = z.infer<typeof servicePointsSchema>;
export type DepartmentsForm = z.infer<typeof departmentsSchema>;
export type CadresForm = z.infer<typeof cadresformSchema>;
export type MohRegulatorFormValues = z.infer<typeof mohRegulatorSchema>;
export type HealthFacilityLicenseFormSchema = z.infer<
    typeof healthFacilityLicenseFormSchema
>;

export type HealthProfessionalFormData = z.infer<
    typeof healthProfessionalSchema
>;

export const deviceSchema = z.object({
    deviceName: z
        .string({ required_error: 'Device name is required' })
        .min(1, 'Device name is required'),
    deviceType: z
        .string({ required_error: 'Device type is required' })
        .min(1, 'Device type is required'),
    manufacturer: z
        .string({ required_error: 'Manufacturer is required' })
        .min(1, 'Manufacturer is required'),
    modelNumber: z
        .string({ required_error: 'Model number is required' })
        .min(1, 'Model number is required'),
    operatingSystem: z
        .string({ required_error: 'Operating system is required' })
        .min(1, 'Operating system is required'),
    storageCapacity: z
        .string({ required_error: 'Storage capacity is required' })
        .min(1, 'Storage capacity is required'),
    ram: z
        .string({ required_error: 'RAM is required' })
        .min(1, 'RAM is required'),
    color: z
        .string({ required_error: 'Color is required' })
        .min(1, 'Color is required'),
    availableQuantity: z
        .number({ required_error: 'Available quantity is required' })
        .min(0, 'Available quantity must be 0 or greater'),
    warrantyPeriod: z
        .string({ required_error: 'Warranty period is required' })
        .min(1, 'Warranty period is required'),
    dateOfPurchase: z
        .string({ required_error: 'Date of purchase is required' })
        .min(1, 'Date of purchase is required'),
    purchasePrice: z
        .number({ required_error: 'Purchase price is required' })
        .min(0, 'Purchase price must be 0 or greater'),
    maintenanceRequired: z.boolean(),
    configureDepreciation: z.boolean(),
    notes: z.string().optional(),
    maintenanceSchedule: z
        .object({
            type: z
                .string({ required_error: 'Maintenance type is required' })
                .min(1, 'Maintenance type is required'),
            frequency: z
                .string({ required_error: 'Maintenance frequency is required' })
                .min(1, 'Maintenance frequency is required'),
            notificationReminder: z
                .string({ required_error: 'Notification reminder is required' })
                .min(1, 'Notification reminder is required'),
            notes: z.string().optional(),
        })
        .optional(),
    depreciation: z
        .object({
            rate: z
                .number({ required_error: 'Depreciation rate is required' })
                .min(0, 'Depreciation rate must be 0 or greater')
                .max(100, 'Depreciation rate cannot exceed 100%'),
            lifespan: z
                .number({ required_error: 'Lifespan is required' })
                .min(1, 'Lifespan must be at least 1 year'),
            salvageValue: z
                .number({ required_error: 'Salvage value is required' })
                .min(0, 'Salvage value must be 0 or greater'),
        })
        .optional(),
});

export type DeviceFormData = z.infer<typeof deviceSchema>;
