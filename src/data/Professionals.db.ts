const Personel_Bio = [
    {
        name: 'Felix Omondi',
        address: 'Street Name, Nairobi, Kenya',
        email: 'Felix@gmail.com',
        phone: '0712345678',
        idNumber: '12345777',
        country: 'Kenya',
        nationality: 'Kenyan',
        county: 'Nairobi',
        category: 'Clinical Officer',
        expertise: 'General Practice',
        degree: 'MBCHB from UON',
        institution: 'Kenya Medical Training College',
        workplace: 'Kenyatta National Hospital',
        experience: 'January 2019 - Present, 5 yrs',
    },
];

const Employment_history = [
    {
        id: '1',
        designation: 'Clinical Officer',
        timeline: 'January 2019 - Present',
        organization: 'Kenya Medical Training College',
        description:
            ' A highly skilled and dedicated clinical officer with a passion for providing quality healthcare services. Experienced in diagnosing and treating various medical conditions, with a strong commitment to patient care and safety.',
    },
    {
        id: '2',
        designation: 'Clinical Officer',
        timeline: 'January 2019 - Present',
        organization: 'Kenya Medical Training College',
        description:
            ' A highly skilled and dedicated clinical officer with a passion for providing quality healthcare services. Experienced in diagnosing and treating various medical conditions, with a strong commitment to patient care and safety.',
    },
    {
        id: '3',
        designation: 'Clinical Officer',
        timeline: 'January 2019 - Present',
        organization: 'Kenya Medical Training College',
        description:
            ' A highly skilled and dedicated clinical officer with a passion for providing quality healthcare services. Experienced in diagnosing and treating various medical conditions, with a strong commitment to patient care and safety.',
    },
];

const job_Application_history = [
    {
        id: '1',
        organization: 'Kenya Medical Training College',
        designation: 'Clinical Officer',
        time: 'January 2019',
        status: 'Received',
    },
    {
        id: '2',
        organization: 'Kenya Medical Training College',
        designation: 'Clinical Officer',
        time: 'January 2019',
        status: 'Received',
    },
    {
        id: '3',
        organization: 'Kenya Medical Training College',
        designation: 'Clinical Officer',
        time: 'January 2019',
        status: 'Received',
    },
];

const job_advertisement = [
    {
        id: '1',
        organization: 'Kenya Medical Training College',
        designation: 'Clinical Officer',
        time: 'January 2019',
        createdAt: '10 days ago',
        description:
            'Lorem ipsum dolor sit amet consectetur adipiscing elit suspendisse Lorem ipsum dolor sit amet consectetur adipiscing elit suspendisse',
    },
    {
        id: '2',
        organization: 'Kenya Medical Training College',
        designation: 'Clinical Officer',
        time: 'January 2019',
        createdAt: '10 days ago',
        description:
            'Lorem ipsum dolor sit amet consectetur adipiscing elit suspendisse Lorem ipsum dolor sit amet consectetur adipiscing elit suspendisse',
    },
    {
        id: '3',
        organization: 'Kenya Medical Training College',
        designation: 'Clinical Officer',
        time: 'January 2019',
        createdAt: '10 days ago',
        description:
            'Lorem ipsum dolor sit amet consectetur adipiscing elit suspendisse Lorem ipsum dolor sit amet consectetur adipiscing elit suspendisse',
    },
];

const employee_details = {
    id: '1',
    name: 'Felix Omondi',
    organization: 'Kenya Medical Training College',
    designation: 'Clinical Officer',
    time: 'January 2019 - Present',
    description:
        'A highly skilled and dedicated clinical officer with a passion for providing quality healthcare services. Experienced in diagnosing and treating various medical conditions, with a strong commitment to patient care and safety.',
};

const Profile = {
    employee_details,
    Employment_history,
    job_Application_history,
    job_advertisement,
};

const license_management = [
    {
        id: '1',
        licenseNo: 'LN212122',
        IdNumber: '2343333',
        licenseType: 'Medical Officer',
        status: 'Pending',
    },
    {
        id: '2',
        licenseNo: 'LN212123',
        IdNumber: '1234567',
        licenseType: 'Clinical Officer',
        status: 'Active',
    },
    {
        id: '3',
        licenseNo: 'LN212124',
        IdNumber: '7654321',
        licenseType: 'Pharmacist',
        status: 'Expired',
    },
    {
        id: '4',
        licenseNo: 'LN212125',
        IdNumber: '9876543',
        licenseType: 'Nurse',
        status: 'Revoked',
    },
];

export const PROFESSIONALS_DB = {
    Personel_Bio,
    employee_details,
    Profile,
    license_management,
};

export const CONVERSATIONS = [
    {
        id: '1',
        name: 'Felix Omondi',
        username: 'felixomondi',
        image: 'https://randomuser.me/api/portraits/men/1.jpg',
        lastMessage: 'Hello, how are you?',
        time: '10:00 AM',
        unreadMessages: 2,
    },
    {
        id: '2',
        name: 'John Doe',
        username: 'johndoe',
        image: 'https://randomuser.me/api/portraits/men/2.jpg',
        lastMessage: 'Are you coming to the meeting?',
        time: '11:00 AM',
        unreadMessages: 1,
    },
    {
        id: '3',
        name: 'Jane Smith',
        username: 'janesmith',
        image: 'https://randomuser.me/api/portraits/men/3.jpg',
        lastMessage: "Don't forget the report!",
        time: '12:00 PM',
        unreadMessages: 0,
    },
    {
        id: '4',
        name: 'Alice Johnson',
        username: 'alicejohnson',
        image: 'https://randomuser.me/api/portraits/men/4.jpg',
        lastMessage: "Let's catch up later.",
        time: '1:00 PM',
        unreadMessages: 3,
    },
    {
        id: '5',
        name: 'Bob Brown',
        username: 'bobbrown',
        image: 'https://randomuser.me/api/portraits/men/5.jpg',
        lastMessage: 'Can you send me the files?',
        time: '2:00 PM',
        unreadMessages: 0,
    },
    {
        id: '6',
        name: 'Charlie Davis',
        username: 'charliedavis',
        image: 'https://randomuser.me/api/portraits/men/6.jpg',
        lastMessage: 'Great job on the presentation!',
        time: '3:00 PM',
        unreadMessages: 0,
    },
];

export const MESSAGES = [
    {
        id: '1',
        senderId: '1', // Assuming '1' is the current user's ID
        senderName: 'Felix Omondi',
        senderImage: 'https://randomuser.me/api/portraits/men/6.jpg',
        receiverId: '2',
        receiverName: 'John Doe',
        receiverImage: 'https://randomuser.me/api/portraits/men/5.jpg',
        message: 'Hello, how are you?',
        time: '10:00 AM',
    },
    {
        id: '2',
        senderId: '2',
        senderName: 'John Doe',
        senderImage: 'https://randomuser.me/api/portraits/men/5.jpg',
        receiverId: '1',
        receiverName: 'Felix Omondi',
        receiverImage: 'https://randomuser.me/api/portraits/men/6.jpg',
        message: 'I am good, thank you!',
        time: '10:01 AM',
    },
    {
        id: '3',
        senderId: '1',
        senderName: 'Felix Omondi',
        senderImage: 'https://randomuser.me/api/portraits/men/5.jpg',
        receiverId: '2',
        receiverName: 'John Doe',
        receiverImage: 'https://randomuser.me/api/portraits/men/6.jpg',
        message: 'Are you coming to the meeting?',
        time: '10:02 AM',
    },
];
