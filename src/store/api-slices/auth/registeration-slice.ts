// store/slices/registrationSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { ApiResponseWithStatus, LoggedInUser, LoginData } from '@/types/types';
import { IdVarificationSchema } from '@/lib/constants/schema';

interface RegistrationState {
    email: string;
    phone: string;
    identification_type: string;
    identification_number: string;
    otp_record?: string;
    role?: string;
    registerFormData?: any;
    invitedUserData?: any;
    organization_data?: any;
    user_profile?: any;
    secondary_user_data?: any;
    flow?: string;
}

const initialState: RegistrationState = {
    email: '',
    phone: '',
    identification_type: '',
    identification_number: '',
    otp_record: '',
    role: '',
    flow: '',
    registerFormData: {},
    invitedUserData: {},
    organization_data: {},
    user_profile: {},
    secondary_user_data: {}, // will rename this to something more meaningful later
};

export const registerationApiSlice = createApi({
    reducerPath: 'registerationApi',
    baseQuery: fetchBaseQuery({ baseUrl: '/api/' }), // Set your API base URL here
    endpoints: (build) => ({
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
        registerationOTPVerify: build.mutation<any, any>({
            query: (data) => {
                return {
                    url: `facility-owner/registor/otp/verify-otp`,
                    method: 'POST',
                    body: data,
                };
            },
        }),
        registerUser: build.mutation<LoggedInUser, LoginData>({
            query: (data) => ({
                url: 'auth/register',
                method: 'POST',
                body: data,
            }),
        }),
        verifyInivitationToken: build.query<any, any>({
            // add proper type here
            query: (data) => ({
                url: 'auth/verify-token', // replace with the correct endpoint
                params: {
                    token: data.token,
                },
            }),
        }),
    }),
});

const registrationSlice = createSlice({
    name: 'registrationAuthSlice',
    initialState,
    reducers: {
        setRegistrationRole(state, action: PayloadAction<string>) {
            return { ...state, role: action.payload };
        },
        setRegistrationInfo(state, action: PayloadAction<RegistrationState>) {
            return { ...state, ...action.payload };
        },
        setOtpRecord(state, action: PayloadAction<string>) {
            return { ...state, otp_record: action.payload };
        },
        setRegistrationFormData(state, action: PayloadAction<string>) {
            return { ...state, user_profile: action.payload };
        },
        setInvitedUserData(state, action: PayloadAction<any>) {
            console.log('Invited User Data:', action.payload);

            return {
                ...state,
                organization_data: action.payload.organization,
                secondary_user_data: action.payload.invited_by,
                flow: 'invite',
            };
        },

        clearRegistrationInfo() {
            return initialState;
        },
    },
});

export const {
    useRegisterationOTPVerifyMutation,
    useSendVerificationCodeMutation,
    useRegisterUserMutation,
    useVerifyInivitationTokenQuery,
} = registerationApiSlice;

export const {
    setRegistrationRole,
    setRegistrationInfo,
    clearRegistrationInfo,
    setOtpRecord,
    setRegistrationFormData,
    setInvitedUserData,
} = registrationSlice.actions;
export default registrationSlice.reducer;
