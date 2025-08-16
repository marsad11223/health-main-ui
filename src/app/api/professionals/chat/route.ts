import { CONVERSATIONS } from '@/data/Professionals.db';
import { ApiResponse, Conversation } from '@/types/types';

export async function GET() {
    const response: ApiResponse<Conversation[]> = {
        data: CONVERSATIONS,
        message: 'Conversations fetched successfully',
        success: true,
    };
    return Response.json(response);
}
