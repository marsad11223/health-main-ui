// Common
export interface ApiResponse<T = undefined> {
    data?: T;
    message: string;
    success: boolean;
}

export interface ApiResponseWithStatus<T = undefined> {
    data?: T;
    message: string;
    status: string;
}

export interface ApiResponseWithPagination<T = undefined> {
    data?: T[];
    currentPage: number;
    totalPages: number;
    totalItems: number;
    message: string;
    success: boolean;
}

export interface ApiResponseWithPaginationForMOH<T = undefined> {
    message: string;
    success: boolean;
    data: T;
    pagination: {
        current_page: number;
        per_page: number;
        total_count: number;
        total_pages: number;
    };
}

export interface ApiResponseWithPaginations<T = undefined> {
    data?: T[];
    pagination: {
        currentPage: number;
        totalPages: number;
        totalItems: number;
    };
}

export interface ApiResponseWithPaginationAndStats<T = undefined> {
    data?: T[];
    currentPage: number;
    totalPages: number;
    totalItems: number;
    message: string;
    success: boolean;
    stats?: {
        [key: string]: number | string;
    };
}

export interface LoginData {
    id?: string | number;
    email?: string;
    password?: string;
    payload?: string;
    module: string;
}

export interface VerifyData {
    id: string;
    phone: string;
    module: string;
}

export interface PasswordResetData {
    password: string;
    confirm_password: string;
    reset_key: string;
}

export interface VerifiedUser {
    name?: string;
    email: string;
    module: string;
    phone: string;
    oneTimeCode?: number;
    payload?: string | null;
    username?: string;
    otp_record?: string;
}

export interface ActivateUser {
    name?: string;
    id: string;
    module: string;
    phone: string;
    oneTimeCode?: number;
}

export interface UserOTPVerification {
    phone: string;
    email: string;
    module: string;
    token: string;
    otpRecord?: string;
}

export interface LoggedInUser {
    _id: string;
    uid: string;
    name: string;
    email: string;
    phone: string;
    is_active: boolean;
    token: string;
    role: string;
}

export type ApiFilterQuery<T> = {
    [K in keyof T]?: string[];
};

export type TablePagination = {
    /**
     * Current page number
     * */
    page: number;
    /**
     * Number of items per page
     * */
    pageSize: number;
    /**
     * Total number of items
     * */
    totalCount: number;
};

// Facility Data Types
export type RolePermissions = 'ADMIN' | 'VIEW' | 'UPDATE' | 'EDIT' | 'APPROVE';
export type FacilityUserRole = {
    id: string;
    name: string;
    description: string;
    createdAt: string;
    permissions: RolePermissions[];
};

export type FacilityOwnersSettings = {
    id: string;
    clusterName: string;
    subcounty: string;
    createdAt: string;
    action: string;
};

export type FacilitySettings = {
    browser: string;
    ip: string;
    time: string;
    device: string;
    action: string;
};

export type EmployeeDetails = {
    name: string;
    phoneNumber: string;
    emailAddress: string;
    assignedFacility?: string;
    idNumber: string;
    countryofResidence?: string;
    nationality: string;
    county: string;
    categoryOfPractice: string;
    instituteOfGraduation?: string;
    degree?: string;
    placeOfPractice?: string;
    license: string;
    licenseFeesPaid?: string;
    licenseType: string;
    expiryDate?: string;
    dateOfIssuance?: string;
    comment?: string;
};

export type ClaimDetails = {
    name: string;
    facilityLevel: string;
    facilityCode: string;
    providerLicense: string;
    type: string;
    beneficiary: string;
    patientName: string;
    gender: string;
    birthDate: string;
    shaNumber: string;
    phone: string;
    nationalId: string;
    claimId: string;
    claimType: string;
    subType: string;
    priority: string;
    provider: string;
    creationDate: string;
    from: string;
    to: string;
    totalAmount: string;
    category: string;
    primaryDiagnosis: string;
    secondaryDiagnosis: string;
    providerInvoiceNumber: string;
    invoiceDate: string;
    invoiceAmount: string;
    patientShare: string;
    patientInvoiceIdentifier: string;
    comment?: string;
};

export type PaymentDetails = {
    name: string;
    facilityLevel: string;
    facilityCode: string;
    providerLicense: string;
    type: string;
    beneficiary: string;
    patientName: string;
    gender: string;
    birthDate: string;
    shaNumber: string;
    phone: string;
    nationalId: string;
    paymentId: string;
    invoiceNumber: string;
    amount: string;
    paymentMethod: string;
    paymentDate: string;
};

export type FacilityEmployee = {
    licenseNumber: string;
    idNumber: string;
    licenseType: string;
    status: string;
    role: string;
    action: string;
};

export type HealthFacilities = {
    facilityName: string;
    category: string;
    owner?: string;
    facilityType: string;
    status: string;
};

export type AffiliationRecord = {
    name: string;
    licenseNumber: string;
    facility: string;
    kephLevel: string;
    subCounty: string;
    status: string;
};

export type FacilityPayments = {
    paymentMethod: string;
    date: string;
    description: string;
    action: string;
    amount: string;
};

export type FacilityAccounts = {
    transaction: string;
    date: string;
    accountNumber: string;
    action: string;
};

export type FacilityAccountDetails = {
    paymentMethod: string;
    date?: string | Date;
    cardName?: string;
    cvv?: string;
    phone?: string;
    cardNumber?: string;
};

export type Transactions = {
    type: string;
    amount: string;
    date: string;
};

export type FacilityDepartments = {
    id: string;
    departmentName: string;
    description: string;
    action: string;
};

export type FacilityServicePoints = {
    id: string;
    servicePointName: string;
    department: string;
    numberofStations: number;
    numberofShifts: number;
    shifts: string;
};

export type Requisition = {
    id?: string;
    name?: string;
    county?: string;
    itemName: string;
    itemDescription: string;
    itemQuantity: number;
    type?: string;
    status?: string;
    workflow_state?: string;
    workflowStatus?: string;
    requisitionDate: string;
    facilityCode: string;
    facilityName: string;
    description: string;
    approved: number;
    pending?: number;
    rejected?: number;
    declined?: number;
    county_name?: string;
    sub_county?: string;
    requisitionNumber?: string;
    devicesRequested?: number;
};

export type RequisitionSubCounty = {
    total_sub_counties: number;
    total_requisitions: number;
    sub_counties: {
        sub_county_id: string;
        sub_county_name: string;
        total_requisitions: number;
        total_devices_requested: number;
        requested_facilities: number;
        pending: number;
        approved: number;
        rejected: number;
    }[];
    items_summary: {
        item_id: string;
        item_name: string;
        total_requested: number;
    }[];
};

export type SingleRequisition = {
    data: {
        status: string;
        data: {
            name: string;
            requisitionNumber: string | null;
            dateOfRequisition: string | null;
            healthFacility: {
                facilityId: string;
                facilityName: string;
                hieId: string;
                facilityMfl: string;
                facilityType: string | null;
                facilityOwner: string | null;
                category: string | null;
                county: string;
                subCounty: string;
                ward: string | null;
                address: string | null;
                phone: string | null;
                email: string | null;
                administrator: string | null;
                kephlLevel: string;
                numberOfRooms: number;
                numberOfMedicalStaff: number;
                numberOfSupportStaff: number;
                website: string | null;
                registrationNumber: string | null;
            };
            workflowState: string;
            creation: string;
            deviceRequested: string;
            deviceType: string;
            description: string;
            quantity: number;
            totalQuantity: number;
            justification: string;
            numberOfHcws: number;
            numberOfSupportStaff: number;
            servicePointsAggregate: number;
            servicePointBreakdown: {
                serviceDeliveryPoint: string;
                numberOfServiceDesks: number;
            }[];
            requesterDetails: {
                userId: string;
                fullName: string;
                email: string;
                mobileNo: string | null;
                designation: string | null;
                department: string | null;
                company: string | null;
            };
            deliveryNotes: any[];
            activityLogs: {
                logType: string;
                timestamp: string;
                user: string;
                userName: string;
                action: string;
                details: string;
                referenceId: string;
            }[];
            totalDeliveryNotes: number;
            totalActivityLogs: number;
        };
        message: string;
    };
};

// All Requisitions Response Type{
//     "data": {
//         "data": [
//             {
//                 "name": "2m5pdlm9pe",
//                 "county": "Kiambu",
//                 "subcounty": "Kabete",
//                 "facilityName": "KYAIMU DISPENSARY",
//                 "workflowState": "Received for Processing",
//                 "creation": "2025-07-18 11:08:51.767823",
//                 "deviceRequested": "PHONE",
//                 "deviceType": "Mobile Phone",
//                 "servicePointBreakdown": [
//                     {
//                         "serviceDeliveryPoint": "Reception",
//                         "numberOfServiceDesks": 5
//                     },
//                     {
//                         "serviceDeliveryPoint": "MCH",
//                         "numberOfServiceDesks": 3
//                     }
//                 ],
//                 "totalQuantity": 8
//             },
//             {
//                 "name": "frttu3tg90",
//                 "county": "Kiambu",
//                 "subcounty": "Kabete",
//                 "facilityName": "KYAIMU DISPENSARY",
//                 "workflowState": "Received for Processing",
//                 "creation": "2025-07-18 11:31:21.302792",
//                 "deviceRequested": "PHONE",
//                 "deviceType": "Mobile Phone",
//                 "servicePointBreakdown": [
//                     {
//                         "serviceDeliveryPoint": "Reception",
//                         "numberOfServiceDesks": 5
//                     },
//                     {
//                         "serviceDeliveryPoint": "MCH",
//                         "numberOfServiceDesks": 3
//                     }
//                 ],
//                 "totalQuantity": 8
//             },
//             {
//                 "name": "in7fir8gcd",
//                 "county": "Kiambu",
//                 "subcounty": "Kabete",
//                 "facilityName": "KYAIMU DISPENSARY",
//                 "workflowState": "Received for Processing",
//                 "creation": "2025-07-18 14:20:03.919520",
//                 "deviceRequested": "PHONE",
//                 "deviceType": "Mobile Phone",
//                 "servicePointBreakdown": [
//                     {
//                         "serviceDeliveryPoint": "Reception",
//                         "numberOfServiceDesks": 5
//                     },
//                     {
//                         "serviceDeliveryPoint": "MCH",
//                         "numberOfServiceDesks": 3
//                     }
//                 ],
//                 "totalQuantity": 8
//             },
//             {
//                 "name": "lbt6s5jlaa",
//                 "county": "Kiambu",
//                 "subcounty": "Kabete",
//                 "facilityName": "KYAIMU DISPENSARY",
//                 "workflowState": "Received for Processing",
//                 "creation": "2025-07-18 11:40:44.583624",
//                 "deviceRequested": "PHONE",
//                 "deviceType": "Mobile Phone",
//                 "servicePointBreakdown": [
//                     {
//                         "serviceDeliveryPoint": "Reception",
//                         "numberOfServiceDesks": 5
//                     },
//                     {
//                         "serviceDeliveryPoint": "MCH",
//                         "numberOfServiceDesks": 3
//                     }
//                 ],
//                 "totalQuantity": 8
//             },
//             {
//                 "name": "REQ-KSM-2025-001",
//                 "county": "Kiambu",
//                 "subcounty": "Kabete",
//                 "facilityName": "KYAIMU DISPENSARY",
//                 "workflowState": "Dispatch for County",
//                 "creation": "2025-07-21 22:41:08.549170",
//                 "deviceRequested": "PHONE",
//                 "deviceType": "Mobile Phone",
//                 "servicePointBreakdown": [
//                     {
//                         "serviceDeliveryPoint": "Reception",
//                         "numberOfServiceDesks": 5
//                     },
//                     {
//                         "serviceDeliveryPoint": "MCH",
//                         "numberOfServiceDesks": 3
//                     }
//                 ],
//                 "totalQuantity": 8
//             },
//             {
//                 "name": "REQ-KSM-2025-002",
//                 "county": "Kiambu",
//                 "subcounty": "Kabete",
//                 "facilityName": "KYAIMU DISPENSARY",
//                 "workflowState": "Dispatch for County",
//                 "creation": "2025-07-21 22:41:19.758919",
//                 "deviceRequested": "PHONE",
//                 "deviceType": "Mobile Phone",
//                 "servicePointBreakdown": [
//                     {
//                         "serviceDeliveryPoint": "Reception",
//                         "numberOfServiceDesks": 5
//                     },
//                     {
//                         "serviceDeliveryPoint": "MCH",
//                         "numberOfServiceDesks": 3
//                     }
//                 ],
//                 "totalQuantity": 8
//             },
//             {
//                 "name": "REQ-KSM-2025-004",
//                 "county": "Kiambu",
//                 "subcounty": "Kabete",
//                 "facilityName": "KYAIMU DISPENSARY",
//                 "workflowState": "Received for Processing",
//                 "creation": "2025-07-22 11:36:31.934749",
//                 "deviceRequested": "PHONE",
//                 "deviceType": "Mobile Phone",
//                 "servicePointBreakdown": [
//                     {
//                         "serviceDeliveryPoint": "Reception",
//                         "numberOfServiceDesks": 5
//                     },
//                     {
//                         "serviceDeliveryPoint": "MCH",
//                         "numberOfServiceDesks": 3
//                     }
//                 ],
//                 "totalQuantity": 8
//             },
//             {
//                 "name": "REQ-KSM-2025-005",
//                 "county": "Kiambu",
//                 "subcounty": "Kabete",
//                 "facilityName": "KYAIMU DISPENSARY",
//                 "workflowState": "Received for Processing",
//                 "creation": "2025-07-22 11:36:42.967902",
//                 "deviceRequested": "PHONE",
//                 "deviceType": "Mobile Phone",
//                 "servicePointBreakdown": [
//                     {
//                         "serviceDeliveryPoint": "Reception",
//                         "numberOfServiceDesks": 5
//                     },
//                     {
//                         "serviceDeliveryPoint": "MCH",
//                         "numberOfServiceDesks": 3
//                     }
//                 ],
//                 "totalQuantity": 8
//             },
//             {
//                 "name": "2kafulksom",
//                 "county": "Nairobi",
//                 "subcounty": "Westlands",
//                 "facilityName": "KYAIMU DISPENSARY",
//                 "workflowState": "Received for Processing",
//                 "creation": "2025-07-17 06:55:45.068128",
//                 "deviceRequested": "PHONE",
//                 "deviceType": "Mobile Phone",
//                 "servicePointBreakdown": [
//                     {
//                         "serviceDeliveryPoint": "Reception",
//                         "numberOfServiceDesks": 5
//                     },
//                     {
//                         "serviceDeliveryPoint": "MCH",
//                         "numberOfServiceDesks": 3
//                     }
//                 ],
//                 "totalQuantity": 8
//             },
//             {
//                 "name": "3hqqmn21h0",
//                 "county": "Nairobi",
//                 "subcounty": "Westlands",
//                 "facilityName": "FID-16-118229-8",
//                 "workflowState": "Facility Submission",
//                 "creation": "2025-07-17 06:57:19.458118",
//                 "deviceRequested": "PHONE",
//                 "deviceType": "Mobile Phone",
//                 "servicePointBreakdown": [
//                     {
//                         "serviceDeliveryPoint": "Reception",
//                         "numberOfServiceDesks": 5
//                     },
//                     {
//                         "serviceDeliveryPoint": "MCH",
//                         "numberOfServiceDesks": 3
//                     }
//                 ],
//                 "totalQuantity": 8
//             },
//             {
//                 "name": "3qufcg1tr6",
//                 "county": "Nairobi",
//                 "subcounty": "Westlands",
//                 "facilityName": "FID-16-118229-8",
//                 "workflowState": "Facility Submission",
//                 "creation": "2025-07-17 06:57:48.603769",
//                 "deviceRequested": "PHONE",
//                 "deviceType": "Mobile Phone",
//                 "servicePointBreakdown": [
//                     {
//                         "serviceDeliveryPoint": "Reception",
//                         "numberOfServiceDesks": 5
//                     },
//                     {
//                         "serviceDeliveryPoint": "MCH",
//                         "numberOfServiceDesks": 3
//                     }
//                 ],
//                 "totalQuantity": 8
//             },
//             {
//                 "name": "40k4bllcci",
//                 "county": "Nairobi",
//                 "subcounty": "Westlands",
//                 "facilityName": "FID-16-118229-8",
//                 "workflowState": "Facility Submission",
//                 "creation": "2025-07-17 06:58:06.794582",
//                 "deviceRequested": "PHONE",
//                 "deviceType": "Mobile Phone",
//                 "servicePointBreakdown": [
//                     {
//                         "serviceDeliveryPoint": "Reception",
//                         "numberOfServiceDesks": 5
//                     },
//                     {
//                         "serviceDeliveryPoint": "MCH",
//                         "numberOfServiceDesks": 3
//                     }
//                 ],
//                 "totalQuantity": 8
//             },
//             {
//                 "name": "orqju05a0b",
//                 "county": "Nairobi",
//                 "subcounty": "Westlands",
//                 "facilityName": "KYAIMU DISPENSARY",
//                 "workflowState": "Received for Processing",
//                 "creation": "2025-07-16 15:10:39.437442",
//                 "deviceRequested": "PHONE",
//                 "deviceType": "Mobile Phone",
//                 "servicePointBreakdown": [
//                     {
//                         "serviceDeliveryPoint": "Reception",
//                         "numberOfServiceDesks": 5
//                     },
//                     {
//                         "serviceDeliveryPoint": "MCH",
//                         "numberOfServiceDesks": 3
//                     }
//                 ],
//                 "totalQuantity": 8
//             },
//             {
//                 "name": "t959j09bh3",
//                 "county": "Nairobi",
//                 "subcounty": "Westlands",
//                 "facilityName": "FID-16-118229-8",
//                 "workflowState": "Facility Submission",
//                 "creation": "2025-07-17 09:30:27.777415",
//                 "deviceRequested": "PHONE",
//                 "deviceType": "Mobile Phone",
//                 "servicePointBreakdown": [
//                     {
//                         "serviceDeliveryPoint": "Reception",
//                         "numberOfServiceDesks": 5
//                     },
//                     {
//                         "serviceDeliveryPoint": "MCH",
//                         "numberOfServiceDesks": 3
//                     }
//                 ],
//                 "totalQuantity": 8
//             }
//         ],
//         "pagination": {
//             "currentPage": 1,
//             "perPage": 20,
//             "totalCount": 14,
//             "totalPages": 1
//         }
//     },
//     "message": "Fetched successfully"
// }

export type AllRequisitionsResponse = {
    data: {
        data: {
            name: string;
            county: string;
            subcounty: string;
            facilityName: string;
            workflowState: string;
            creation: string;
            deviceRequested: string;
            deviceType: string;
            servicePointBreakdown: {
                serviceDeliveryPoint: string;
                numberOfServiceDesks: number;
            }[];
            totalQuantity: number;
        }[];
        pagination: TablePagination;
    };
    message: string;
};

export type ChartValue = { name: string; value: number };

export type DashboardType = {
    totalBalance: string;
    expenditures: ChartValue[];
    depositAmount: ChartValue[];
};

export type AfyaPayDashboard = {
    dashboard: DashboardType;
    transactions: Transactions[];
};
export type FacilityUser = {
    id: string;
    userId: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: FacilityUserRole;
    createdAt: string;
};

export type FinancialFilterOption = {
    label: string;
    key: string;
    options: {
        value: string;
        label: string;
    }[];
};

// End Facility Data Types

// Regulators setings data types & interfaces
export interface ApiResponseForRegulator<T = undefined> {
    id: string;
    data?: T[];
    message: string;
    success: boolean;
    activeTab?: number;
    fees?: string;
}

export type License = {
    id: string;
    licenseName: string;
    description: string;
    duration: string;
    fees: string;
    action?: undefined;
};
export interface PersonalBio {
    name: string;
    email: string;
    phoneNumber: string;
    designation: string;
}

export type EditPersonalBioPayload = Pick<
    PersonalBio,
    'email' | 'name' | 'phoneNumber'
>;
// MOH Regulators Data Types
export type MohRegulators = {
    id: string;
    regulatoryBodyName: string;
    registrationNumber: string;
    adminName: string;
    hugCount: number | null;
    hugType: string | null;
};

export type RegulatorProfessionals = {
    id: string;
    licenseNo: string;
    idNumber: string;
    caderType: string;
    licenseStatus: string;
    facilitiesAssigned: string[];
};

// Facility-owner Facility Tab
export interface Facility {
    id: number;
    facilityName: string;
    kephLevel: string;
    facilityType: string;
}

// Facility Owner Data Types
export type FinancialData<T extends string = string> = Record<T, string>;

export type EContractingData = FinancialData<
    | 'contractId'
    | 'facilityName'
    | 'insuranceCompany'
    | 'contractTerm'
    | 'startDate'
    | 'enddate'
    | 'status'
>;

export type ClaimsData = FinancialData<
    'id' | 'facilityName' | 'patient' | 'amount' | 'status'
>;

export type SettlementsData = FinancialData<
    | 'paymentId'
    | 'facilityName'
    | 'invoiceNumber'
    | 'paymentDate'
    | 'amount'
    | 'paymentMethod'
    | 'status'
>;

export type StatementsData = FinancialData<
    | 'contractId'
    | 'facilityName'
    | 'insuranceCompany'
    | 'credit'
    | 'debit'
    | 'balance'
>;

export type FacilityImprovementFundData = FinancialData<
    | 'fifaccount'
    | 'facilityName'
    | 'credit'
    | 'debit'
    | 'balance'
    | 'utilization'
>;

export type FinancialDataTypes = Record<string, string>;

export type PreAuthInsurance = {
    practitioner: {
        id: string;
        name: string;
        qualification: string;
        nationalId: string;
        registrationNumber: string;
        gender: string;
        phoneNumber: string;
        email: string;
        postalAddress: string;
        city: string;
    };
    provider: {
        name: string;
        level: string;
        id: string;
        license: string;
        sladeCode: string;
        providerType: string;
        status: string;
    };
    patient: {
        id: string;
        name: string;
        gender: string;
        dob: string;
        nationalId: string;
        phoneNumber: string;
        email: string;
    };
    claim: {
        id: string;
        createdAt: string;
        preAuthToken: string;
        providerRef: string;
        patientRef: string;
        claimType: string;
        claimSubType: string;
        diagnosis: string;
        clinicalIndication: string;
        coverageRef: string;
        focal: boolean;
        priority: string;
        totalCost: string;
        billablePeriod: {
            start: string;
            end: string;
        };
    };
    procedure: {
        servicePeriod: string;
        code: string;
        quantity: string;
        unitPrice: string;
        totalCost: string;
        serviceDate: string;
    };
    attachment: {
        id: string;
        name: string;
        url: string;
        type: string;
        size: string;
    };
};

export type ClaimsInsurance = {
    facility: {
        name: string;
        facilityLevel: string;
        providerLicense: string;
        facilityCode: string;
        type: string;
        beneficiary: string;
    };
    patient: {
        name: string;
        gender: string;
        birthDate: string;
        shaNumber: string;
        phone: string;
        nationalId: string;
    };

    claim: {
        claimId: string;
        claimType: string;
        subType: string;
        priority: string;
        provider: string;
        creationDate: string;
        status: string;
        billableFrom: string;
        billableTo: string;
        totalAmount: string;
        category: string;
        primaryDiagnosis: string;
        secondaryDiagnosis: string;
    };
    invoice: {
        providerInvoiceNumber: string;
        invoiceDate: string;
        invoiceAmount: string;
        patientShare: string;
        patientInvoiceIdentifier: string;
    };
};

export type ApiFacilityOwnerResponse = QueryResponse<{
    data: FinancialDataTypes[];
    currentPage: number;
    totalItems: number;
    totalPages: number;
}>;

export type QueryResponse<T> = {
    data: T;
    isLoading?: boolean;
    isFetching?: boolean;
    success: boolean;
    totalItems: number;
    currentPage: number;
    totalPages: number;
};

// Type for a single personnel bio entry
export type PersonalBioTypes = {
    name: string;
    address: string;
    email: string;
    phone: string;
    idNumber: string;
    country: string;
    nationality: string;
    county: string;
    category: string;
    expertise: string;
    degree: string;
    institution: string;
    workplace: string;
    experience: string;
};

// Type for employment history
export type EmploymentHistory = {
    id: string;
    designation: string;
    timeline: string;
    organization: string;
    description: string;
};

// Type for job application history
export type JobApplicationHistory = {
    id: string;
    organization: string; // Consider correcting to "organization" in actual data
    designation: string;
    time: string;
    status: string;
};

// Type for job advertisement
export type JobAdvertisement = {
    id: string;
    organization: string; // Same note here
    designation: string;
    time: string;
    createdAt: string;
    description: string;
};

// Type for employee details
export type EmployeeDetailsTypes = {
    id: string;
    name: string;
    organization: string; // Same note here
    designation: string;
    time: string;
    description: string;
};

// Full profile type
export type ProfileType = {
    employee_details: EmployeeDetailsTypes;
    Employment_history: EmploymentHistory[];
    job_Application_history: JobApplicationHistory[];
    job_advertisement: JobAdvertisement[];
};

export type AfyaPaySettingsResponse = {
    personalInformation: {
        name: string;
        profession: string;
        defaultPaymentMethod: {
            provider: string;
            maskedNumber: string;
        };
    };
    security: {
        walletPin: string;
    };
    emailAddresses: string[];
    address: {
        streetAddress: string;
        city: string;
        county: {
            name: string;
            code: string;
        };
    };
    nationality: string;
};

export type Shift = {
    id: number;
    title: string;
    startTime: string;
    duration: number; // in minutes
    date: string; // YYYY-MM-DD format
    endTime: string;
    department: string;
    others: string[]; // Could be image URLs or names
    color: string; // background color code
    startDate?: string; // YYYY-MM-DD format
    endDate?: string; // YYYY-MM-DD format
};

export type WeekDay = {
    day: string;
    daySmall: string;
    date: string;
    dateText: string;
    isToday: boolean;
};

export type Conversation = {
    id: string;
    name: string;
    username: string;
    image: string;
    lastMessage: string;
    time: string;
    unreadMessages: number;
};

export type Message = {
    id: string;
    senderId: string;
    senderName: string;
    senderImage: string;
    receiverId: string;
    message: string;
    time: string;
};

export type FacilityLicense = {
    id: string;
    number: string;
    type: string;
    fees: string;
    status: string;
    issuedDate: string;
    expiryDate: string;
    attachments: string[];
};

// Asset Managemnet Types

export type AssetCategory = {
    id: string;
    name: string;
    code: string;
    description: string;
    dateCreated: string;
};

export type WorkflowStep = {
    stepName: string;
    role: string;
};

export type AssetRequisitionType = {
    id: string;
    name: string;
    assetCategory: string;
    description: string;
    isGlobal: boolean;
    workflow: WorkflowStep[];
};

export type MaintenanceSchedule = {
    scheduleId: string;
    serialNumber: string;
    assetName: string;
    assetCategory?: string;
    assetType?: string;
    maintenanceType: string;
    frequency: string;
    notificationReminder: string;
    notes?: string;
};

export interface Supplier {
    id: string;
    name: string;
    category: string;
    registration: string;
    kra: string;
    county: string;
    location: string;
    phoneNumber: string;
    emailAddress: string;
    postalAddress: string;
    status: string;
    representatives: SupplierRepresentative[];
    paymentDetails: SupplierPaymentDetail[];
    documents: SupplierDocument[];
}

export interface SupplierRepresentative {
    id: string;
    name: string;
    position: string;
    phoneNumber: string;
    emailAddress: string;
    isPrimary: boolean;
}

export interface SupplierPaymentDetail {
    id: string;
    bankName: string;
    accountNumber: string;
    branch: string;
    swiftCode?: string;
}

export interface SupplierDocument {
    id: string;
    name: string;
    type: string;
    url: string;
}

export interface SupplierDetails extends Supplier {
    // Additional fields for detailed view if needed
    createdAt: string;
    updatedAt: string;
}

export interface DeliveryNote {
    id: string;
    dateOfDispatch: string;
    county: string;
    status: string;
    totalItems: number;
}

export interface PurchaseOrder {
    id: string;
    poid: string;
    county: string;
    date: string;
    supplier: string;
    action: string;
    status:
        | 'partiallyFulfilled'
        | 'submitted'
        | 'processing'
        | 'fulfilled'
        | 'received';
}
export interface DeliveryNoteDetails {
    note_id: string;
    po_id: string;
    posting_date: string;
    supplier: string;
    supplier_address: string;
    county: string;
    county_address: string;
    status: string;
    total_ordered_items: number;
    total_items: number;
    items_list: {
        [key: string]: number;
    };
    items_detail: Array<{
        item_code: string;
        serial: string;
        serial2: string;
        sim_serial: string;
        device_type: string;
        part: string;
        note: string;
    }>;
}

export type UHCDevice = {
    id: string;
    facilityName: string;
    facilityType: string;
    county: string;
    subCounty: string;
    registrationNumber: string;
    address: string;
    deviceName: string;
    deviceType: string;
    manufacturer: string;
    modelNumber: string;
    operatingSystem: string;
    storageCapacity: string;
    ram: string;
    color: string;
    availableQuantity: number;
    warrantyPeriod: string;
    dateOfPurchase: string;
    purchasePrice: number;
    maintenanceRequired: boolean;
    configureDepreciation: boolean;
    notes?: string;
    status: string;
    dateAdded: string;
    workflowStatus: string;
    maintenanceSchedule?: {
        type: string;
        frequency: string;
        notificationReminder: string;
        notes?: string;
    };
    depreciation?: {
        rate: number;
        lifespan: number;
        salvageValue: number;
    };
};

export type UHCDeviceFormData = Omit<
    UHCDevice,
    'id' | 'facilityName' | 'status' | 'dateAdded' | 'workflowStatus'
>;
