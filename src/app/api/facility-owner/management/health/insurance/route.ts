import {
    ApiResponseWithPagination,
    ClaimsInsurance,
    PreAuthInsurance,
} from '@/types/types';
import { NextRequest } from 'next/server';

const preAuthResponseData: PreAuthInsurance[] = [
    {
        practitioner: {
            id: '1',
            name: 'Dr. John Doe',
            city: 'Lagos',
            email: 'email@example.com',
            phoneNumber: '08012345678',
            gender: 'Male',
            nationalId: '123456789',
            postalAddress: '123, Lagos Street',
            qualification: 'MBBS',
            registrationNumber: '123456',
        },
        provider: {
            id: '1',
            name: 'Health Provider',
            level: 'Primary',
            license: '123456',
            providerType: 'Hospital',
            sladeCode: '123456',
            status: 'Active',
        },
        patient: {
            id: '1',
            name: 'John Doe',
            dob: '1990-01-01',
            email: 'john@example.com',
            gender: 'Male',
            nationalId: '123456789',
            phoneNumber: '080123456',
        },
        procedure: {
            code: '123456',
            quantity: '1',
            serviceDate: '2021-01-01',
            servicePeriod: '1',
            totalCost: '1000',
            unitPrice: '1000',
        },
        claim: {
            id: '1',
            billablePeriod: {
                end: '2021-01-01',
                start: '2021-01-01',
            },
            claimSubType: 'Institutional',
            claimType: 'Professional',
            clinicalIndication: 'Indication',
            coverageRef: '123456',
            createdAt: '2021-01-01',
            diagnosis: 'Diagnosis',
            focal: true,
            patientRef: '123456',
            priority: 'Normal',
            preAuthToken: '123456',
            providerRef: '123456',
            totalCost: '1000',
        },
        attachment: {
            id: '1',
            name: 'Attachment',
            size: '1000',
            type: 'PDF',
            url: 'https://example.com',
        },
    },
];

const claimsResponseData: ClaimsInsurance[] = [
    {
        facility: {
            name: 'ABC Medical Center',
            facilityLevel: 'Level 3',
            providerLicense: 'LIC-123456',
            facilityCode: 'FAC-7890',
            type: 'Hospital',
            beneficiary: 'John Doe',
        },
        patient: {
            name: 'John Doe',
            gender: 'Male',
            birthDate: '1990-05-15',
            shaNumber: 'SHA-456789',
            phone: '+254712345678',
            nationalId: '1234567890',
        },
        claim: {
            claimId: '1',
            claimType: 'Institutional',
            subType: 'Inpatient',
            priority: 'Normal',
            provider: 'Organization/29953',
            creationDate: '22nd Oct 2024',
            status: 'Active',
            billableFrom: '2024-12-29T08:30:06+03:00',
            billableTo: '2025-01-04T08:01:59+03:00',
            totalAmount: '13,440 KES',
            category: 'Procedure',
            primaryDiagnosis:
                'Plasmodium malariae malaria without complication',
            secondaryDiagnosis: 'Bacterial infection of unspecified site',
        },
        invoice: {
            providerInvoiceNumber: '1795',
            invoiceDate: '2024-12-29',
            invoiceAmount: '13,440 KES',
            patientShare: '0 KES',
            patientInvoiceIdentifier: 'VZZEDKQEZY',
        },
    },
];

export async function GET(request: NextRequest) {
    const searchParams = request?.nextUrl?.searchParams;

    const insuranceType = searchParams.get('insuranceType');
    if (!insuranceType || !['preAuth', 'claims'].includes(insuranceType)) {
        return Response.json({
            success: false,
            message:
                'Invalid insurance type. Required insuranceType: preAuth or claims',
        });
    }
    // TODO: Append data type for claims insurance
    let response:
        | ApiResponseWithPagination<PreAuthInsurance>
        | ApiResponseWithPagination<ClaimsInsurance>;
    if (insuranceType === 'preAuth') {
        response = {
            data: preAuthResponseData,
            success: true,
            message: 'Success',
            currentPage: 1,
            totalItems: 0,
            totalPages: 1,
        };
    } else {
        response = {
            data: claimsResponseData,
            success: true,
            message: 'Success',
            currentPage: 1,
            totalItems: 0,
            totalPages: 1,
        };
    }

    return Response.json(response);
}
