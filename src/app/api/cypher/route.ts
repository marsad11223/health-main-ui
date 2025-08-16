import { decryptDataWithRSA_AES } from '@/lib/decrypt';
import { encryptDataWithRSA_AES } from '@/lib/encryptor';

// encrypt data
export async function POST(request: Request) {
    const body = await request.json();

    const encryptedData = encryptDataWithRSA_AES(body);

    return new Response(JSON.stringify({ data: encryptedData }), {
        headers: {
            'Content-Type': 'application/json',
        },
    });
}

// decrypt data
export async function PUT(request: Request) {
    const { data } = await request.json();

    const decryptedData = decryptDataWithRSA_AES(data);
    return new Response(JSON.stringify(decryptedData), {
        headers: {
            'Content-Type': 'application/json',
        },
    });
}
