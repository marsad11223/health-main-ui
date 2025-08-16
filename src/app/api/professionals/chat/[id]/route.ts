import { MESSAGES } from '@/data/Professionals.db';
import { ApiResponse, Message } from '@/types/types';

export async function GET() {
    const response: ApiResponse<Message[]> = {
        data: MESSAGES,
        message: 'Messages fetched successfully',
        success: true,
    };
    return Response.json(response);
}
