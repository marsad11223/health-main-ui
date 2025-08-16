const professionals_licenses = [
    {
        id: '1',
        licenseName: 'Nursing',
        description: 'Nursing license...',
        duration: '12 Months',
        selectCader: ['Dcotor'],
        qualification: 'Degree',
        durationType: 'Flexible',
        licenseFees: 12000,
        renewable: true,
    },
    {
        id: '2',
        licenseName: 'Midwifery',
        description: 'Midwifery license...',
        duration: '12 Months',
        selectCader: ['Dcotor'],
        qualification: 'Degree',
        durationType: 'Flexible',
        licenseFees: 12000,
        renewable: false,
    },
    {
        id: '3',
        licenseName: 'Doctor',
        description: 'Doctor license...',
        duration: '24 Months',
        selectCader: ['Dcotor'],
        qualification: 'Degree',
        durationType: 'Flexible',
        licenseFees: 12000,
        renewable: false,
    },
    {
        id: '4',
        licenseName: 'Pharmacist',
        description: 'Pharmacist license...',
        duration: '12 Months',
        selectCader: ['Dcotor'],
        qualification: 'Degree',
        durationType: 'Flexible',
        licenseFees: 12000,
        renewable: false,
    },
    {
        id: '5',
        licenseName: 'Special Needs',
        description: 'Special Needs license...',
        duration: '12 Months',
        selectCader: ['Dcotor'],
        qualification: 'Degree',
        durationType: 'Flexible',
        licenseFees: 12000,
        renewable: false,
    },
    {
        id: '6',
        licenseName: 'Special Needs',
        description: 'Special Needs license...',
        duration: '12 Months',
        selectCader: ['Dcotor'],
        qualification: 'Degree',
        durationType: 'Flexible',
        licenseFees: 12000,
        renewable: false,
    },
    {
        id: '7',
        licenseName: 'Special Needs',
        description: 'Special Needs license...',
        duration: '12 Months',
        selectCader: ['Dcotor'],
        qualification: 'Degree',
        durationType: 'Flexible',
        licenseFees: 12000,
        renewable: false,
    },
    {
        id: '8',
        licenseName: 'Special Needs',
        description: 'Special Needs license...',
        duration: '12 Months',
        selectCader: ['Dcotor'],
        qualification: 'Degree',
        durationType: 'Flexible',
        licenseFees: 12000,
        renewable: false,
    },
];

const health_facility_license = [
    {
        id: '1',
        licenseName: 'Faith Based',
        description: 'Faith Bases orgs...',
        facilityType: ['level 1'],
        duration: '12 Months',
        durationType: 'Flexible',
        licenseFees: 12000,
    },
    {
        id: '2',
        licenseName: 'Psychiatric',
        description: 'Psychiatric level hospitals',
        facilityType: ['level 2'],
        duration: '12 Months',
        durationType: 'Flexible',
        licenseFees: 6000,
    },
    {
        id: '3',
        licenseName: 'Pharmacy',
        description: 'PPB approved bodies',
        facilityType: ['level 3'],
        duration: ['12 Months'],
        durationType: 'Flexible',
        licenseFees: 5000,
    },
];

const education_facility_license = [
    {
        id: '1',
        licenseName: 'Medical School',
        description: 'Higher education institutions',
        duration: '12 Months',
        durationType: 'Flexible',
        licenseFees: 12000,
    },
    {
        id: '2',
        licenseName: 'Dental',
        description: 'Higher education institutions',
        duration: '12 Months',
        durationType: 'Flexible',
        licenseFees: 4000,
    },
    {
        id: '3',
        licenseName: 'Pharmacy School',
        description: 'Higher education institutions',
        duration: '12 Months',
        durationType: 'Flexible',
        licenseFees: 6000,
    },
];

const cpd_provider = [
    {
        id: '1',
        licenseName: 'Sole Proprietorship',
        description: 'Nursing Accredited by bodies...',
        duration: '12 Months',
        licenseFees: 12000,
        durationType: 'Flexible',
    },
    {
        id: '2',
        licenseName: 'Firm',
        description: 'Accredited by bodies...',
        duration: '12 Months',
        licenseFees: 3000,
        durationType: 'Flexible',
    },
    {
        id: '3',
        licenseName: 'Sole Proprietorship',
        description: 'Accredited by bodies...',
        duration: '12 Months',
        licenseFees: 500,
        durationType: 'Flexible',
    },
];

const regulators = [
    {
        id: 1,
        name: 'John Doe',
        email: 'johndoe@gmail.com',
        phoneNumber: '+254712345678',
        designation: 'Regulatory Body Super Admin',
    },
];

const organizations = [
    {
        id: 1,
        directorDesignation: 'CEO',
        city: 'Nairobi',
        postalAddress: 'P.O. Box 12345',
        streetAddress: '123 Main St',
        postalCode: '00100',
        phone: '+254712345678',
        email: 'info@example.com',
        website: 'https://www.example.com',
        directorName: 'John Doe',
        directorEmail: 'john.doe@example.com',
        directorPhone: '+254712345679',
        registrationNumber: 'REG123456',
        kra: 'A123456789B',
    },
];

const organizationsBio = [
    {
        id: 1,
        directorDesignation: 'CEO',
        city: 'Nairobi',
        postalAddress: 'P.O. Box 12345',
        streetAddress: '123 Main St',
        postalCode: '00100',
        phone: '+254712345678',
        email: 'info@example.com',
        website: 'https://www.example.com',
        directorName: 'John Doe',
        directorEmail: 'john.doe@example.com',
        directorNumber: '+254712345679',
        registrationNumber: 'REG123456',
        kraPin: 'A123456789B',
        organizationName: 'Health Organization',
    },
];

const health_facility_license_data = [
    {
        id: 1,
        facilityName: 'Nairobi Hospital',
        category: 'Private',
        owner: 'Private',
        facilityType: 'Private Hospital',
        status: 'Active',
    },
    {
        id: 2,
        facilityName: 'Nairobi',
        category: 'Private',
        owner: 'Private',
        facilityType: 'Private Hospital',
        status: 'Active',
    },
];

export const REGULATOR_DATA = [
    professionals_licenses,
    health_facility_license,
    education_facility_license,
    cpd_provider,
];

const notifications = [
    {
        id: 1,

        title: '<b>Dr. John Chege</b> from <b>KMPDC</b> has requested a review ',
        description: 'Check facility license review',
        link: '#',
        date: '2025-01-14',
    },
    {
        id: 2,

        title: 'Scheduled Maintenance',
        description:
            'Our platform will undergo maintenance on 2025-01-20 from 2:00 AM to 5:00 AM UTC.',
        link: '#',
        date: '2025-01-10',
    },
    {
        id: 3,
        sent: true,
        title: 'Welcome to the Community!',
        description:
            'Thank you for joining our platform. Explore your dashboard to get started.',
        link: '#',
        date: '2025-01-12',
    },
    {
        id: 4,
        imageUrl: 'https://via.placeholder.com/40',
        sent: true,
        title: 'Security Update',
        description:
            'We recommend updating your account password to enhance security.',
        link: '#',
        date: '2025-01-13',
    },
];

const health_facility_license_details = [
    {
        id: 1,
        facilityName: 'Nairobi Hospital',
        facilityAddress: 'Argwings Kodhek Rd, Nairobi',
        facilityType: 'Private Hospital',
        facilityClassification: 'Level 6',
        phoneNumber: '0712345678',
        email: 'info@nairobinospital.com',
        website: 'https://www.nairobinospital.com',
        owner: 'Private',
        category: 'Private',
        registrationNumber: 'REG123456',

        // License Details
        licenseNumber: 'LN123456',
        licenseFee: 5000,
        licenseType: 'Comprehensive Health Center',
        expiryDate: new Date('2025-12-31'),
        issueDate: new Date('2020-09-01'),
        documentFile: null, // Mock file data would typically be a URL or a file object

        status: 'Active',
    },
    {
        id: 2,
        facilityName: 'MediCare Clinic',
        facilityAddress: 'Westlands, Nairobi',
        facilityType: 'Clinic',
        facilityClassification: 'Level 3',
        phoneNumber: '0798765432',
        email: 'contact@medicare.com',
        website: '',
        owner: 'Dr. John Doe',
        category: 'Public',
        registrationNumber: 'REG987654',

        // License Details
        licenseNumber: 'LN987654',
        licenseFee: 2500,
        licenseType: 'Clinic',
        expiryDate: new Date('2024-10-22'),
        issueDate: new Date('2020-10-01'),
        documentFile: null,

        status: 'Expired',
    },
];

export const REGULATORS_DB = {
    regulators,
    organizations,
    organizationsBio,
    notifications,
    health_facility_license_data,
    health_facility_license_details,
};
