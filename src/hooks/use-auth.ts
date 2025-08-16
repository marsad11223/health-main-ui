'use client';
import { signIn, signOut } from 'next-auth/react';
import {
    useVerifyUserMutation,
    setVerificationResponse,
    useActivateUserMutation,
    useActivatePinMutation,
} from '@/store/api-slices/auth/auth-slice';
import { useRegisterUserMutation } from '@/store/api-slices/auth/registeration-slice';
import { toast } from 'sonner';
import type { RootState } from '@/store/store';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { encrypt, decrypt } from '@/lib/utils';
import {
    useVerifyOTPMutation,
    setLoggedInUser,
    clearLoggedInUser,
    useLogoutUserMutation,
} from '@/store/api-slices/auth/auth-slice';
import { getRolePath } from '@/lib/utils';
import { encryptDataWithRSA_AES } from '@/lib/encryptor';
import { persistState, removeState } from '@/lib/persist-state';

//const origin = typeof window !== 'undefined' ? window.location.origin : '';
const messageText = (action?: string) =>
    `User ${action === 'reset' ? 'verified' : 'Activated'} failed:`;

//const getPath = (basePath: string, action?: string) => {
//    return basePath === 'regulators' || basePath === 'professionals'
//        ? `/login-verification${action ? `?action=${action}` : ''}`
//        : `/activation-verification${action ? `?action=${action}` : ''}`;
//};

export function useAuth() {
    const router = useRouter();
    const dispatch = useDispatch();

    const user = useSelector((state: RootState) => state.auth.verifiedUser);
    const logedInUser = useSelector(
        (state: RootState) => state.auth.loggedInUser,
    );
    const [verifyUser, { isLoading, isError, error }] = useVerifyUserMutation();
    const [logoutUser] = useLogoutUserMutation();
    const [
        verifyOTP,
        { isLoading: isOtpLoading, isError: isOtpError, error: otpError },
    ] = useVerifyOTPMutation();
    const [
        activateUser,
        {
            isLoading: isActivateUserMutationLoading,
            isError: isActivateUserMutationError,
            error: activateUserMutationError,
        },
    ] = useActivateUserMutation();
    const [
        activatePin,
        {
            isLoading: isActivatePinMutationLoading,
            isError: isActivatePinMutationError,
            error: ActivatePinMutationError,
        },
    ] = useActivatePinMutation();
    const [
        registerUser,
        {
            isLoading: isRegisterUserMutationLoading,
            isError: isRegisterUserMutationError,
            error: registerUserMutationError,
        },
    ] = useRegisterUserMutation();

    const handleActivateUser = async (data: any, action?: string) => {
        await activateUser({
            ...data,
            action,
            module: '',
        })
            .unwrap()
            .then((result) => {
                const parsedData = JSON.parse(decrypt(result.toString()));
                if (parsedData.code === 200) {
                    dispatch(setVerificationResponse(parsedData.user));
                    toast.success(
                        parsedData.message ??
                            `User ${action === 'reset' ? 'verification' : 'Activated'} successful`,
                    );
                    setTimeout(() => {
                        //if (basePath) {
                        //    router.push(getPath(basePath, action));
                        //}
                    }, 200);
                } else {
                    console.error(messageText(action), parsedData);
                    toast.error(messageText(action), parsedData);
                }
            })
            .catch((err) => {
                toast.error(messageText(action), err);
            });
    };
    const handleFacilityVerification = async (data: any) => {
        const encryptedData = encryptDataWithRSA_AES({
            username: data.email,
            password: data.password,
        });
        await verifyUser({
            payload: encryptedData,
            module: '',
        })
            .unwrap()
            .then((result: any) => {
                if (result.status === 'success') {
                    dispatch(
                        setVerificationResponse({
                            username: data.email,
                            ...result.data,
                        }),
                    );
                    toast.success(result.message ?? 'verified user successful');
                    setTimeout(() => {
                        router.push(`/login-verification`);
                    }, 200);
                } else {
                    console.error('user verification failed:', result);
                    toast.error('Invalid credentials!', result);
                }
            })
            .catch((err) => {
                toast.error('Invalid credentials!', err);
            });
    };
    const handleUserVerification = async (data: any) => {
        const encryptedPassword = encrypt(data.password);
        await verifyUser({
            email: data.email,
            id: data?.id,
            password: encryptedPassword,
            module: '',
        })
            .unwrap()
            .then((result: any) => {
                const parsedData = JSON.parse(result.toString());
                if (parsedData.code === 200) {
                    dispatch(setVerificationResponse(parsedData.user));
                    toast.success(result.message ?? 'verified user successful');
                    setTimeout(() => {
                        router.push(`/login-verification`);
                    }, 200);
                } else {
                    console.error('user verification failed:', parsedData);
                    toast.error('Invalid credentials!', parsedData);
                }
            })
            .catch((err) => {
                toast.error('Invalid credentials!', err);
            });
    };

    const handlePinActivation = async (data: any) => {
        await activatePin({
            ...data,
            id: 1,
            phone: data.phone,
            module: '',
        })
            .unwrap()
            .then((result) => {
                const parsedData = JSON.parse(decrypt(result.toString()));
                if (parsedData.code === 200) {
                    dispatch(setVerificationResponse(parsedData.user));
                    toast.success(
                        parsedData.message ?? 'user PIN activated successful',
                    );
                    setTimeout(() => {
                        router.push(`/activation-complete`);
                    }, 200);
                } else {
                    console.error('user PIN activation failed:', parsedData);
                    toast.error('user PIN activation failed', parsedData);
                }
            })
            .catch((err) => {
                toast.error('user PIN activation failed', err);
            });
    };

    const handleAuth = async (otpCode: number) => {
        const payload = encryptDataWithRSA_AES({
            username: user?.username || '',
            otp: String(otpCode),
            otp_record: user?.otp_record || '',
        });
        await verifyOTP({
            email: user?.email || '',
            phone: user?.phone || '',
            module: '',
            oneTimeCode: otpCode,
            payload,
        })
            .unwrap()
            .then(async (result: any) => {
                if (result.status === 'success') {
                    dispatch(setLoggedInUser(result?.data?.user));
                    // Also sign in with NextAuth.js for session management
                    signIn('credentials', {
                        email: result?.data?.user?.email,
                        role: result?.data?.user?.role_profile,
                        module: '',
                        redirect: false, // ✅ Ensures it's a POST request
                    }).then((resp) => {
                        if (resp?.ok) {
                            // Redirect user
                            persistState(
                                'userRoleProfile',
                                result?.data?.user?.role_profile,
                            );
                            toast.success(result?.message);

                            const path = getRolePath(
                                result?.data?.user?.role_profile ?? '',
                            );
                            router.push(path);
                        }
                    });
                }
            })
            .catch((err) => {
                toast.error('User verification failed', err);
                router.push(`/login`);
            });
    };

    const handleRegistration = async (data: any) => {
        await registerUser(data)
            .unwrap()
            .then((result: any) => {
                if (result.success) {
                    toast.success(
                        result.message ?? 'user registration successful',
                    );
                    router.push(`/registration-complete`);
                }
            })
            .catch((err) => {
                toast.error('user verification failed', err);
            });
    };
    //const handleKeycloakLogout = async () => {
    //    try {
    //        // First, sign out from NextAuth
    //        // Get the Keycloak end session URL from your environment variables
    //        //const keycloakBaseUrl = 'https://sso.kenya-hie.health';
    //        //const keycloakRealm = basePath;
    //        //// Construct the Keycloak logout URL
    //        //const keycloakLogoutUrl = new URL(
    //        //    `${keycloakBaseUrl}/realms/${keycloakRealm}/protocol/openid-connect/logout`,
    //        //);
    //        //// Add the client_id and post-logout redirect URI as query parameters
    //        //keycloakLogoutUrl.searchParams.append(
    //        //    'client_id',
    //        //    `${basePath}-client`,
    //        //);
    //        //keycloakLogoutUrl.searchParams.append(
    //        //    'post_logout_redirect_uri',
    //        //    encodeURI(`https:/-healthpro.dha.go.ke`),
    //        //);
    //        //// Redirect to Keycloak's logout endpoint
    //        //window.location.href = keycloakLogoutUrl.toString();
    //    } catch (error) {
    //        console.error('Logout failed:', error);
    //        // Handle error appropriately
    //    }
    //};
    const handleLogout = async () => {
        //await handleKeycloakLogout();
        //await fetch('/api/auth/logout', { method: 'POST' });\
        logoutUser().catch((error) => {
            console.log('error:', error);
        });
        signOut({
            //callbackUrl: `/login`,
            //redirect: true,
        }).then(() => {
            dispatch(setLoggedInUser(null));
            removeState('userRoleProfile');
        });
    };

    return {
        signInWithKeyCloak: signIn,
        handleUserVerification,
        handleAuth,
        isLoading,
        isError,
        isOtpLoading,
        isOtpError,
        otpError,
        error,
        user,
        logedInUser,
        handleLogout,
        setLoggedInUser,
        handleActivateUser,
        handleRegistration,
        isRegisterUserMutationLoading,
        handleFacilityVerification,
        isRegisterUserMutationError,
        registerUserMutationError,
        isActivateUserMutationLoading,
        isActivateUserMutationError,
        activateUserMutationError,
        isActivatePinMutationLoading,
        isActivatePinMutationError,
        ActivatePinMutationError,
        handlePinActivation,
        clearLoggedInUser,
    };
}
