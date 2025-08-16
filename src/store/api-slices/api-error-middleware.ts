import { isRejectedWithValue } from '@reduxjs/toolkit';
import type { Middleware } from '@reduxjs/toolkit';
import { toast } from 'sonner';

interface ErrorPayload {
    status: number;
    data: {
        message: string;
        success: boolean;
    };
}

interface RejectedAction {
    type: string;
    payload?: ErrorPayload;
    meta: object;
    error: {
        message: string;
    };
}

// Example of action object:
//   const action: RejectedAction = {
//     type: "api/executeMutation/rejected",
//     payload: {
//       status: 404,
//       data: {
//         message: "some message",
//         success: false,
//       },
//     },
//     meta: {
//       RTK_autoBatch: true,
//       arg: {
//         type: mutation or query,
//         endpointName: "name of the endpoint in the api",
//         originalArgs: payload or query,
//         track: true,
//       },
//       requestId: "uAasq5hC2BzoikkBgttyi",
//       rejectedWithValue: true,
//       requestStatus: "rejected",
//       aborted: false,
//       condition: false,
//     },
//     error: {
//       message: "Rejected",
//     },
//   };

/**
 * Log a warning and show a toast!
 */
export const rtkQueryErrorLogger: Middleware = () => (next) => (action) => {
    if (isRejectedWithValue(action)) {
        toast.error('Something went wrong', {
            description: extractErrorMessage(action as any),
        });
    }
    return next(action);
};

function extractErrorMessage(action: RejectedAction): string {
    let message = 'Failed to complete request';

    if (action.payload && action.payload.data) {
        message =
            typeof action.payload.data === 'string'
                ? action.payload.data
                : action.payload.data.message;
    } else if (action.error)
        message =
            'data' in action.error
                ? (action.error.data as { message: string }).message
                : action.error.message;

    return message;
}
