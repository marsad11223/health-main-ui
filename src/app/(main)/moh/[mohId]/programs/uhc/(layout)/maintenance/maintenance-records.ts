export interface Facility {
    name: string;
    type: string;
    county: string;
    subCounty: string;
    registrationNumber: string;
    address: string;
}

export interface Device {
    name: string;
    type: string;
    serialNumber: string;
    modelNumber: string;
    brand: string;
    warranty: string;
}

export interface MaintenanceHistory {
    date: string;
    type: string;
    notes: string;
    performedBy: string;
}

export interface Ticket {
    id: string;
    status: 'Pending' | 'In Progress' | 'Resolved';
    facility: Facility;
    device: Device;
    reportedDate: string;
    maintenanceType: string;
    frequency: string;
    notes: string;
    history: MaintenanceHistory[];
}

export interface Tickets {
    tickets: Ticket[];
}

export const tickets: Tickets = {
    tickets: [
        {
            id: '1',
            status: 'Resolved',
            facility: {
                name: 'Mbagathi County Hospital',
                type: 'Health Centre',
                county: 'Nairobi County',
                subCounty: 'Langata',
                registrationNumber: '5283182',
                address: 'Mbagathi',
            },
            device: {
                name: 'Samsung Galaxy Tab A9',
                type: 'Tablet',
                serialNumber: '2383873837',
                modelNumber: 'SM-X110',
                brand: 'Samsung',
                warranty: '12 Months',
            },
            reportedDate: '2025-05-01',
            maintenanceType: 'Corrective',
            frequency: 'As Needed',
            notes: 'The device is not powering on despite being fully charged. Attempts to restart using power + volume buttons were unsuccessful.',
            history: [
                {
                    date: '15/04/2025',
                    type: 'Preventive',
                    notes: 'Updated system software',
                    performedBy: 'John Doe',
                },
                {
                    date: '15/04/2025',
                    type: 'Corrective',
                    notes: 'Verified device stability',
                    performedBy: 'Jane Smith',
                },
                {
                    date: '15/04/2025',
                    type: 'Preventive',
                    notes: 'Inspected power unit',
                    performedBy: 'Jane Smith',
                },
            ],
        },
        {
            id: '2',
            status: 'In Progress',
            facility: {
                name: 'Kenyatta National Hospital',
                type: 'Hospital',
                county: 'Nairobi County',
                subCounty: 'Westlands',
                registrationNumber: '5283183',
                address: 'Kenyatta',
            },
            device: {
                name: 'iPad Air',
                type: 'Tablet',
                serialNumber: 'A123456789',
                modelNumber: 'iPad6,11',
                brand: 'Apple',
                warranty: '24 Months',
            },
            reportedDate: '2025-05-15',
            maintenanceType: 'Preventive',
            frequency: 'Monthly',
            notes: 'Routine maintenance check scheduled for all iPads in the facility',
            history: [
                {
                    date: '15/04/2025',
                    type: 'Preventive',
                    notes: 'Performed hardware inspection',
                    performedBy: 'Mike Johnson',
                },
                {
                    date: '15/03/2025',
                    type: 'Preventive',
                    notes: 'Updated iOS to latest version',
                    performedBy: 'Sarah Brown',
                },
            ],
        },
        {
            id: '3',
            status: 'Pending',
            facility: {
                name: 'Kakamega Referral Hospital',
                type: 'Referral Hospital',
                county: 'Kakamega County',
                subCounty: 'Kakamega',
                registrationNumber: '5283184',
                address: 'Kakamega',
            },
            device: {
                name: 'Lenovo ThinkPad L14',
                type: 'Laptop',
                serialNumber: '21C1S03D00',
                modelNumber: '21C1S03D00',
                brand: 'Lenovo',
                warranty: '18 Months',
            },
            reportedDate: '2025-05-06',
            maintenanceType: 'Corrective',
            frequency: 'As Needed',
            notes: 'Battery not holding charge properly',
            history: [],
        },
        {
            id: '4',
            status: 'Resolved',
            facility: {
                name: 'Kisumu County Hospital',
                type: 'County Hospital',
                county: 'Kisumu County',
                subCounty: 'Kisumu',
                registrationNumber: '5283185',
                address: 'Kisumu',
            },
            device: {
                name: 'Dell Latitude 5430',
                type: 'Laptop',
                serialNumber: 'B1500CEAE',
                modelNumber: 'B1500CEAE',
                brand: 'Dell',
                warranty: '24 Months',
            },
            reportedDate: '2025-05-22',
            maintenanceType: 'Preventive',
            frequency: 'Quarterly',
            notes: 'Routine hardware inspection',
            history: [
                {
                    date: '15/02/2025',
                    type: 'Preventive',
                    notes: 'Completed hardware inspection',
                    performedBy: 'James Wilson',
                },
            ],
        },
        {
            id: '5',
            status: 'In Progress',
            facility: {
                name: 'Garissa Referral Hospital',
                type: 'Referral Hospital',
                county: 'Garissa County',
                subCounty: 'Garissa',
                registrationNumber: '5283186',
                address: 'Garissa',
            },
            device: {
                name: 'HP ProBook 450 G9',
                type: 'Laptop',
                serialNumber: '3C7E9EA#STC',
                modelNumber: '3C7E9EA#STC',
                brand: 'HP',
                warranty: '12 Months',
            },
            reportedDate: '2025-05-01',
            maintenanceType: 'Corrective',
            frequency: 'As Needed',
            notes: 'Screen brightness issues reported',
            history: [
                {
                    date: '30/04/2025',
                    type: 'Preventive',
                    notes: 'Initial inspection scheduled',
                    performedBy: 'System Admin',
                },
            ],
        },
        {
            id: '6',
            status: 'Pending',
            facility: {
                name: 'Kilifi County Hospital',
                type: 'County Hospital',
                county: 'Kilifi County',
                subCounty: 'Kilifi',
                registrationNumber: '5283187',
                address: 'Kilifi',
            },
            device: {
                name: 'Samsung Galaxy Tab S6',
                type: 'Tablet',
                serialNumber: 'SM-T860',
                modelNumber: 'SM-T860',
                brand: 'Samsung',
                warranty: '12 Months',
            },
            reportedDate: '2025-05-01',
            maintenanceType: 'Preventive',
            frequency: 'Monthly',
            notes: 'Routine maintenance check',
            history: [],
        },
        {
            id: '7',
            status: 'Resolved',
            facility: {
                name: 'Isiolo County Hospital',
                type: 'County Hospital',
                county: 'Isiolo County',
                subCounty: 'Isiolo',
                registrationNumber: '5283188',
                address: 'Isiolo',
            },
            device: {
                name: 'ASUS VivoBook 15',
                type: 'Laptop',
                serialNumber: 'V15-123456',
                modelNumber: 'V15',
                brand: 'ASUS',
                warranty: '18 Months',
            },
            reportedDate: '2025-05-01',
            maintenanceType: 'Preventive',
            frequency: 'Quarterly',
            notes: 'Routine hardware check',
            history: [
                {
                    date: '15/01/2025',
                    type: 'Preventive',
                    notes: 'Completed hardware inspection',
                    performedBy: 'Technical Staff',
                },
            ],
        },
        {
            id: '2',
            status: 'In Progress',
            facility: {
                name: 'Kenyatta National Hospital',
                type: 'Hospital',
                county: 'Nairobi County',
                subCounty: 'Westlands',
                registrationNumber: '5283183',
                address: 'Kenyatta',
            },
            device: {
                name: 'iPad Air',
                type: 'Tablet',
                serialNumber: 'A123456789',
                modelNumber: 'iPad6,11',
                brand: 'Apple',
                warranty: '24 Months',
            },
            reportedDate: '2025-05-15',
            maintenanceType: 'Preventive',
            frequency: 'Monthly',
            notes: 'Routine maintenance check scheduled for all iPads in the facility',
            history: [
                {
                    date: '15/04/2025',
                    type: 'Preventive',
                    notes: 'Performed hardware inspection',
                    performedBy: 'Mike Johnson',
                },
                {
                    date: '15/03/2025',
                    type: 'Preventive',
                    notes: 'Updated iOS to latest version',
                    performedBy: 'Sarah Brown',
                },
            ],
        },
    ],
};
