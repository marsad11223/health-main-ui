import { createApi } from '@reduxjs/toolkit/query/react';
import type {
    LoginData,
    LoggedInUser,
    VerifiedUser,
    ActivateUser,
    PasswordResetData,
    UserOTPVerification,
    VerifyData,
    ApiResponseWithStatus,
} from '@/types/types';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { destroyCookie } from 'nookies';
import { axiosBaseQuery } from '@/lib/api';
import { IdVarificationSchema } from '@/lib/constants/schema';

interface UsersState {
    verifiedUser: VerifiedUser | null;
    loggedInUser: LoggedInUser | null;
    token: string;
}

const initialState: UsersState = {
    verifiedUser: null,
    loggedInUser: null,
    token: '',
};

export const authApiSlice = createApi({
    reducerPath: 'authApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/' }), // Set your API base URL here
    endpoints: (build) => ({
        activateUser: build.mutation<ActivateUser, VerifyData>({
            query: (data) => ({
                url: 'auth/activation',
                method: 'POST',
                body: data,
            }),
        }),
        activatePin: build.mutation<ActivateUser, VerifyData>({
            query: (data) => ({ url: 'auth/pin', method: 'POST', body: data }),
        }),
        verifyUser: build.mutation<VerifiedUser, LoginData>({
            query: (data) => ({
                url: 'auth/verify',
                method: 'POST',
                data,
            }),
        }),

        sendVerificationCode: build.mutation<
            ApiResponseWithStatus<IdVarificationSchema>,
            IdVarificationSchema
        >({
            query: (data) => ({
                url: 'facility-owner/registor/otp',
                method: 'POST',
                body: data,
            }),
        }),
        // OLD ONE
        verifyOTP: build.mutation<UserOTPVerification, VerifiedUser>({
            query: (data) => ({ url: 'auth/otp', method: 'POST', data }),
        }),

        loginUser: build.mutation<LoggedInUser, LoginData>({
            query: (data) => ({
                url: 'auth/login',
                method: 'POST',
                data,
            }),
        }),

        logoutUser: build.mutation<any, void>({
            query: () => ({ url: `auth/logout`, method: 'GET' }),
        }),
        fetchLoggedInUserDetails: build.query<LoggedInUser, string>({
            query: (uid) => ({ url: `auth/user/${uid}` }),
        }),
        updatePasswordRequest: build.mutation<void, LoginData>({
            query: (data) => ({
                url: 'auth/request_update_password',
                method: 'POST',
                body: data,
            }),
        }),
        updatePassword: build.mutation<void, PasswordResetData>({
            query: (data) => ({
                url: 'auth/update_password',
                method: 'POST',
                body: data,
            }),
        }),
        forgotPassword: build.mutation<
            ApiResponseWithStatus<any>,
            { username: string }
        >({
            query: (data) => ({
                url: 'auth/forgot-password',
                method: 'POST',
                data,
            }),
        }),
        validatePasswordResetToken: build.mutation<
            ApiResponseWithStatus<any>,
            { token: string }
        >({
            query: (data) => ({
                url: 'auth/validate-password-reset-token',
                method: 'POST',
                data,
            }),
        }),
        resetPassword: build.mutation<
            ApiResponseWithStatus<any>,
            { token: string; new_password: string }
        >({
            query: (data) => ({
                url: 'auth/reset-password',
                method: 'POST',
                data,
            }),
        }),
    }),
});

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setVerificationResponse: (
            state,
            action: PayloadAction<VerifiedUser>,
        ) => {
            state.verifiedUser = action.payload;
        },
        setToken: (state, action: PayloadAction<string>) => {
            state.token = action.payload;
        },
        clearToken: (state) => {
            state.token = '';
            destroyCookie(null, 'token');
        },
        setLoggedInUser: (
            state,
            action: PayloadAction<LoggedInUser | null>,
        ) => {
            state.loggedInUser = action.payload;
        },
        clearLoggedInUser: (state) => {
            state.loggedInUser = null;
        },
    },
});

export const {
    setToken,
    clearToken,
    setLoggedInUser,
    clearLoggedInUser,
    setVerificationResponse,
} = authSlice.actions;

export const {
    useActivateUserMutation,
    useActivatePinMutation,
    useVerifyOTPMutation,
    useLoginUserMutation,
    useLogoutUserMutation,
    useVerifyUserMutation,
    useUpdatePasswordMutation,
    useFetchLoggedInUserDetailsQuery,
    useUpdatePasswordRequestMutation,
    useForgotPasswordMutation,
    useValidatePasswordResetTokenMutation,
    useResetPasswordMutation,
} = authApiSlice;

// export {
//     setToken,
//     clearToken,
//     setLoggedInUser,
//     clearLoggedInUser,
//     useLoginUserMutation,
//     useLogoutUserMutation,
//     useVerifyOTPMutation,
//     useVerifyUserMutation,
//     useActivateUserMutation,
//     setVerificationResponse,
//     useActivatePinMutation,
//     useRegisterUserMutation,
//     useUpdatePasswordMutation,
//     useFetchLoggedInUserDetailsQuery,
//     useUpdatePasswordRequestMutation,
//     useForgotPasswordMutation,
//     useValidatePasswordResetTokenMutation,
//     useResetPasswordMutation,
// };
