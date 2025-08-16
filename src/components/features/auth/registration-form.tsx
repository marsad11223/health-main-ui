'use client';

import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
    FieldErrors,
    SubmitHandler,
    useForm,
    UseFormRegister,
} from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { RegistrationSchema, registrationSchema } from '@/lib/constants/schema';
import { PhoneCell, MailIcon } from '@/assets/svgs';
import { useAuth } from '@/hooks/use-auth';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import CustomTooltip from '@/components/common/custom-tooltip';
import { InfoIcon } from '@/assets/svgs/index';
import { Controller } from 'react-hook-form';
import { LoaderIcon } from '@/assets/svgs';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { Label } from '@/components/ui/label';

type PersonalDetailsSectionProps = {
    register: UseFormRegister<RegistrationSchema>;
    errors: FieldErrors<RegistrationSchema>;
    control: any;
    registerationData?: RootState['registerationAuth'];
    isDisabled?: boolean;
};
const PersonalDetailsSection: React.FC<PersonalDetailsSectionProps> = ({
    register,
    errors,
    control,
}) => {
    const formControl = control || {};
    return (
        <div className="my-2">
            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px] underline-offset-auto">
                Your Personal Details
            </span>
            <div className="space-y-3 rounded-xl border border-[#D0D5DD] p-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Input
                        id="firstName"
                        label="First Name"
                        placeholder="Enter your first name"
                        type={'text'}
                        // disabled={true}
                        error={errors.firstName?.message}
                        {...register('firstName')}
                    />
                    <Input
                        id="middleName"
                        label="Middle Name"
                        placeholder="Enter Middle Name"
                        type={'text'}
                        // disabled={true}
                        error={errors.middleName?.message}
                        {...register('middleName')}
                    />
                    <Input
                        id="name"
                        label="Last Name"
                        placeholder="Enter your last name"
                        type={'text'}
                        // disabled={true}
                        error={errors.lastName?.message}
                        {...register('lastName')}
                    />{' '}
                    <div>
                        <label
                            className={`block text-sm font-medium text-gray-700 dark:text-gray-100`}
                        >
                            Gender
                        </label>
                        <Controller
                            control={formControl}
                            name="gender"
                            render={({ field }) => (
                                <Select
                                    onValueChange={field.onChange}
                                    value={field.value}
                                >
                                    <SelectTrigger className="w-full bg-white">
                                        <SelectValue placeholder="Select Gender" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {['Male', 'Female', 'Other'].map(
                                            (item) => (
                                                <SelectItem
                                                    key={item}
                                                    value={item}
                                                >
                                                    {item}
                                                </SelectItem>
                                            ),
                                        )}
                                    </SelectContent>
                                </Select>
                            )}
                        />
                        {errors?.gender && (
                            <p className="text-sm text-red-500">
                                {errors.gender.message}
                            </p>
                        )}
                    </div>
                    <div>
                        <label
                            className={`block text-sm font-medium text-gray-700 dark:text-gray-100`}
                        >
                            Date of Birth
                        </label>
                        {/* Date of Birth Picker */}
                        <Controller
                            control={control}
                            name="date_of_birth"
                            rules={{ required: 'Date of birth is required' }}
                            render={({ field }) => (
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <button
                                            type="button"
                                            className="w-full rounded-md border bg-white p-2 text-left"
                                        >
                                            {field.value
                                                ? format(field.value, 'PPP') // Format the date
                                                : 'Select Date of Birth'}
                                        </button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                        <Calendar
                                            mode="single"
                                            selected={field.value}
                                            onSelect={field.onChange}
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                            )}
                        />
                        {errors?.date_of_birth && (
                            <p className="text-sm text-red-500">
                                {errors?.date_of_birth.message}
                            </p>
                        )}
                    </div>
                    <Input
                        id="designation"
                        label="Designation"
                        placeholder="Enter designation"
                        type={'text'}
                        // disabled={registerationData?.role !== null}
                        error={errors.designation?.message}
                        {...register('designation')}
                    />{' '}
                    <div>
                        <Input
                            id="phoneNumber"
                            label="Phone Number"
                            placeholder="Enter your phone number"
                            type={'tel'}
                            startIcon={PhoneCell}
                            // disabled={true}
                            error={errors.phoneNumber?.message}
                            {...register('phoneNumber')}
                        />{' '}
                    </div>
                    <div>
                        <Input
                            id="username"
                            label="Email address"
                            placeholder="Enter your email address"
                            type={'email'}
                            startIcon={MailIcon}
                            required
                            // disabled={
                            //     registerationData?.user_profile?.email !== null
                            // }
                            error={errors.username?.message}
                            {...register('username')}
                        />{' '}
                    </div>
                    <Input
                        id="clientId"
                        label="Client ID"
                        placeholder="Enter your client ID"
                        type={'text'}
                        // disabled={registerationData?.user_profile?.id !== null}
                        error={errors.clientId?.message}
                        {...register('clientId')}
                    />
                </div>
            </div>
        </div>
    );
};

const OrganizationDetailsSection: React.FC<PersonalDetailsSectionProps> = ({
    register,
    errors,
    isDisabled,
    control,
}) => {
    // const formControl = control || {};
    return (
        <div className="my-2">
            <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px] underline-offset-auto">
                <span className="font-inter decoration-skip-none inline-flex flex-row items-center gap-1 text-left text-lg font-semibold leading-[28px] underline-offset-auto">
                    Organization Details{' '}
                    <strong className="text-red-500">*</strong>{' '}
                    <CustomTooltip
                        text="Fill in the details of the organization you represent. All facilities to be managed under this account will be expected to be under this organization"
                        className="max-w-96 bg-white px-5 text-black shadow-lg"
                    >
                        <InfoIcon className="cursor-pointer" />
                    </CustomTooltip>
                </span>
            </span>
            <div className="space-y-3 rounded-xl border border-[#D0D5DD] p-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Input
                        id="organizationName"
                        label="Organization Name"
                        placeholder="Enter your organization name"
                        type={'text'}
                        disabled={isDisabled}
                        error={errors.organizationName?.message}
                        {...register('organizationName')}
                    />
                    <Input
                        id="head_office"
                        label="Head Office"
                        placeholder="Enter head office"
                        type={'text'}
                        disabled={isDisabled}
                        error={errors.head_office?.message}
                        {...register('head_office')}
                    />{' '}
                    <Input
                        id="address"
                        label="Address"
                        placeholder="Enter your address"
                        type={'text'}
                        disabled={isDisabled}
                        error={errors.address?.message}
                        {...register('address')}
                    />{' '}
                    <div>
                        <Input
                            id="official_phone_number"
                            label="Phone Number"
                            placeholder="Enter your phone number"
                            type={'tel'}
                            startIcon={PhoneCell}
                            disabled={isDisabled}
                            error={errors.official_phone_number?.message}
                            {...register('official_phone_number')}
                        />{' '}
                    </div>
                    <Input
                        id="official_email"
                        label="Email address"
                        placeholder="Enter your email address"
                        type={'email'}
                        disabled={isDisabled}
                        error={errors.address?.message}
                        {...register('official_email')}
                    />
                    <Input
                        id="registration_number"
                        label="Registration Number"
                        placeholder="Enter your registration number"
                        type={'text'}
                        // disabled={isDisabled}
                        error={errors.registration_number?.message}
                        {...register('registration_number')}
                    />
                    <div>
                        <label
                            className={`block text-sm font-medium text-gray-700 dark:text-gray-100`}
                        >
                            Regions
                        </label>
                        <Controller
                            control={control}
                            name="custom_has_regions"
                            rules={{ required: 'Please select an option' }}
                            render={({ field }) => (
                                <RadioGroup
                                    value={field.value?.toString()}
                                    onValueChange={(val) =>
                                        field.onChange(val === 'true')
                                    }
                                    className="flex gap-4"
                                >
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem
                                            value="true"
                                            id="true"
                                        />
                                        <Label htmlFor="true">True</Label>
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem
                                            value="false"
                                            id="false"
                                        />
                                        <Label htmlFor="false">False</Label>
                                    </div>
                                </RadioGroup>
                            )}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function RegistrationForm() {
    const [isInvitedFlow, setIsInvitedFlow] = React.useState(false);
    const registerationData = useSelector(
        (state: RootState) => state.registerationAuth,
    );

    console.log(registerationData, 're');

    const isDisabled = false; //isInvitedFlow

    const isFacilityOwner = registerationData?.role === 'Organization Owner'; // will check again

    const {
        handleRegistration,
        isRegisterUserMutationLoading,
        isRegisterUserMutationError,
        registerUserMutationError,
    } = useAuth();

    const form = useForm<RegistrationSchema>({
        resolver: zodResolver(registrationSchema),
        defaultValues: {
            // Personal Details
            firstName: '',
            middleName: '',
            lastName: '',
            designation: '',
            phoneNumber: '',
            clientId: '',
            gender: '',
            date_of_birth: undefined as unknown as Date,

            // Organization Details
            organizationName: '',
            official_phone_number: '',
            official_email: '',
            head_office: '',
            address: '',
            registration_number: '',
            custom_has_regions: false,

            //  Secondary User Details - Admin/Owner
            secondaryFirstName: '',
            secondaryLastName: '',
            secondaryRole: '',
            secondaryPhoneNumber: '',
            secondaryEmail: '',
            isAdmin: false,

            // Account Credentials
            username: '',
            password: '',
            confirmPassword: '',
        },
    });

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = form;
    const password = watch('password', '');

    console.log(errors, 'erros');

    const passwordRules = {
        length: (pw: string) => pw.length >= 8 && pw.length <= 16,
        upper: (pw: string) => /[A-Z]/.test(pw),
        number: (pw: string) => /\d/.test(pw),
        special: (pw: string) => /[!@#$%^&*(),.?":{}|<>]/.test(pw),
    };

    useEffect(() => {
        setIsInvitedFlow(registerationData?.flow === 'invite' ? true : false);

        form.reset({
            isAdmin:
                registerationData.secondary_user_data.role ===
                'Organization Owner'
                    ? true
                    : false,

            // User Profile Details
            firstName: registerationData?.user_profile?.first_name || '',
            middleName: registerationData?.user_profile?.middle_name || '',
            lastName: registerationData?.user_profile?.last_name || '',
            designation: registerationData?.role || '',
            phoneNumber: registerationData?.user_profile?.phone || '',
            clientId: registerationData?.user_profile?.id || '',
            gender: registerationData?.user_profile?.gender || '',
            date_of_birth: registerationData?.user_profile?.date_of_birth
                ? new Date(registerationData?.user_profile?.date_of_birth)
                : undefined,
            username: registerationData?.user_profile?.email
                ? registerationData?.user_profile?.email
                : '',

            // organization details
            organizationName: registerationData?.organization_data?.name || '',
            official_phone_number:
                registerationData?.organization_data?.phone || '',
            official_email: registerationData?.organization_data?.email || '',
            head_office: registerationData?.organization_data?.address || '', // backend is not sending this data
            address: registerationData?.organization_data?.address || '',
            registration_number:
                registerationData?.organization_data?.registration_number || '',

            // secondary user details
            secondaryFirstName:
                registerationData?.secondary_user_data?.first_name || '',
            secondaryRole: registerationData?.secondary_user_data?.role || '',
            secondaryLastName:
                registerationData?.secondary_user_data?.last_name || '',
            secondaryPhoneNumber: '',
            secondaryEmail: registerationData?.secondary_user_data?.email || '',
        });
    }, [form, registerationData, isFacilityOwner]);

    const submit: SubmitHandler<RegistrationSchema> = async (data) => {
        const payload = {
            // User Details
            user_details: {
                role: registerationData?.role,
                first_name: data.firstName,
                last_name: data.lastName,
                middle_name: data.middleName,
                id_type: registerationData?.identification_type,
                id_number: registerationData?.identification_number,
                phone_number: data.phoneNumber,
                email: data.username,
                client_registry_id: registerationData.user_profile.id,
                gender: data.gender,
                date_of_birth: data?.date_of_birth
                    ? format(data.date_of_birth, 'yyyy-MM-dd')
                    : null,
            },
            // Organization Details
            organization_details: {
                name: data.organizationName,
                address: data.address,
                official_phone_number: data.official_phone_number,
                official_email: data.official_email,
                head_office: data.head_office,
                registration_number: data.registration_number,
                custom_has_regions: data.custom_has_regions,
            },
            // Account Credentials
            account_credentials: {
                username: data.username,
                password: data.password,
            },
            // Secondary User Details - Admin/Owner
            secondary_user_details: {
                first_name: data.secondaryFirstName,
                last_name: data.secondaryLastName,
                email: data.secondaryEmail,
                phone: data.secondaryPhoneNumber,
                role: data.secondaryRole,
            },
        };

        console.log(payload);

        handleRegistration(payload);
    };

    return (
        <>
            <form
                className="mx-auto my-20 w-full bg-white p-6 md:w-9/12"
                onSubmit={handleSubmit(submit)}
            >
                <p className="font-inter decoration-skip-none mb-5 text-center text-[30px] font-semibold leading-[38px] underline-offset-auto">
                    Please complete the form below to register.
                </p>

                <>
                    {isFacilityOwner ? (
                        <>
                            <PersonalDetailsSection
                                register={register}
                                errors={errors}
                                control={form.control}
                                registerationData={registerationData}
                            />

                            <OrganizationDetailsSection
                                register={register}
                                errors={errors}
                                isDisabled={isDisabled}
                                control={form.control}
                            />
                        </>
                    ) : (
                        <>
                            <OrganizationDetailsSection
                                register={register}
                                errors={errors}
                                isDisabled={isDisabled}
                                control={form.control}
                            />
                            <PersonalDetailsSection
                                register={register}
                                errors={errors}
                                registerationData={registerationData}
                                control={form.control}
                            />
                        </>
                    )}
                </>

                <div className="my-2">
                    {isFacilityOwner && !isInvitedFlow && (
                        <>
                            {' '}
                            <span className="font-inter decoration-skip-none inline-flex flex-row items-center gap-1 text-left text-[16px] font-semibold leading-[28px] underline-offset-auto">
                                Do you want to add an Organization Admin now?{' '}
                                <CustomTooltip
                                    text="As an Organization Admin, they help manage all facilities within the organization. They have authority to oversee operations, users, and resources across multiple facilities, supporting the Organization Owner in maintaining the Organization."
                                    className="max-w-96 bg-white px-5 text-black shadow-lg"
                                >
                                    <InfoIcon className="cursor-pointer" />
                                </CustomTooltip>
                            </span>
                            <Controller
                                name="isAdmin"
                                control={form.control}
                                defaultValue={false}
                                render={({ field }) => (
                                    <RadioGroup
                                        className="flex flex-row"
                                        onValueChange={(val) =>
                                            field.onChange(val === 'yes')
                                        } // Handle value change
                                        value={field.value ? 'yes' : 'no'} // Control the value
                                    >
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="yes" />
                                            <span>Yes</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="no" />
                                            <span>No</span>
                                        </div>
                                    </RadioGroup>
                                )}
                            />
                        </>
                    )}

                    {(!isFacilityOwner ||
                        form.watch('isAdmin') ||
                        isInvitedFlow) && (
                        <>
                            <div className="font-inter decoration-skip-none mt-3 text-left text-[18px] font-semibold leading-[28px] underline-offset-auto">
                                {isFacilityOwner
                                    ? 'Organization Admin Details'
                                    : 'Organization Owner Details'}
                                <strong className="text-red-500">*</strong>
                            </div>
                            <div className="space-y-3 rounded-xl border border-[#D0D5DD] p-6">
                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <Input
                                        required
                                        id="secondaryFirstName"
                                        label="Full Name"
                                        placeholder="Enter your full name"
                                        type={'text'}
                                        disabled={isDisabled}
                                        error={
                                            errors.secondaryFirstName?.message
                                        }
                                        {...register('secondaryFirstName')}
                                    />{' '}
                                    <Input
                                        required
                                        id="secondaryLastName"
                                        label="Last Name"
                                        placeholder="Enter admin Last name"
                                        type={'text'}
                                        disabled={isDisabled}
                                        error={
                                            errors.secondaryLastName?.message
                                        }
                                        {...register('secondaryLastName')}
                                    />{' '}
                                    <Input
                                        required
                                        id="secondaryRole"
                                        label="Designation"
                                        placeholder="Enter designation"
                                        type={'text'}
                                        disabled={isDisabled}
                                        error={errors.secondaryRole?.message}
                                        {...register('secondaryRole')}
                                    />{' '}
                                    <div>
                                        <Input
                                            required
                                            id="secondaryPhoneNumber"
                                            label="Phone Number"
                                            placeholder="Enter your phone number"
                                            type={'text'}
                                            startIcon={PhoneCell}
                                            // disabled={isDisabled}
                                            error={
                                                errors.secondaryPhoneNumber
                                                    ?.message
                                            }
                                            {...register(
                                                'secondaryPhoneNumber',
                                            )}
                                        />{' '}
                                    </div>
                                    <div>
                                        <Input
                                            required
                                            id="secondaryEmail"
                                            label="Email address"
                                            placeholder="Enter your email address"
                                            type={'email'}
                                            startIcon={MailIcon}
                                            // disabled={isDisabled}
                                            error={
                                                errors.secondaryEmail?.message
                                            }
                                            {...register('secondaryEmail')}
                                        />
                                    </div>
                                </div>

                                <p className="text-sm">
                                    {`The Organization ${isFacilityOwner ? 'admin' : 'Owner'} will receive an
                                        invitation to register on this platform`}
                                </p>
                            </div>
                        </>
                    )}
                </div>

                <div className="my-2">
                    <span className="font-inter decoration-skip-none text-left text-[18px] font-semibold leading-[28px] underline-offset-auto">
                        Set Account Credentials Below{' '}
                        <strong className="text-red-500">*</strong>
                    </span>
                    <div className="space-y-3 rounded-xl border border-[#D0D5DD] p-6">
                        <div className="flex w-full flex-col md:flex-row">
                            <div className="w-1/2 px-2">
                                <Input
                                    id="username"
                                    label="Email address"
                                    placeholder="Enter your email address"
                                    type={'email'}
                                    startIcon={MailIcon}
                                    required
                                    // disabled={
                                    //     registerationData?.user_profile
                                    //         ?.email !== null
                                    // }
                                    error={errors.username?.message}
                                    {...register('username')}
                                />
                                <p className="text-xs text-green-600">
                                    *same as user email
                                </p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <Input
                                id="password"
                                label="Set Password"
                                required
                                placeholder="Enter password"
                                type={'password'}
                                disabled={false}
                                error={errors.password?.message}
                                {...register('password')}
                            />

                            <Input
                                id="confirmPassword"
                                label="Confirm Password"
                                required
                                placeholder="Enter your password again"
                                type={'password'}
                                disabled={false}
                                error={errors.confirmPassword?.message}
                                {...register('confirmPassword')}
                            />
                        </div>
                        <div>
                            <ul className="mt-2 space-y-1 text-sm">
                                <li
                                    className={
                                        passwordRules.length(password)
                                            ? 'text-green-600'
                                            : 'text-red-500'
                                    }
                                >
                                    {passwordRules.length(password) ? '✓' : '✕'}{' '}
                                    Between 8 and 16 characters
                                </li>
                                <li
                                    className={
                                        passwordRules.upper(password)
                                            ? 'text-green-600'
                                            : 'text-red-500'
                                    }
                                >
                                    {passwordRules.upper(password) ? '✓' : '✕'}{' '}
                                    At least 1 upper case letter
                                </li>
                                <li
                                    className={
                                        passwordRules.number(password)
                                            ? 'text-green-600'
                                            : 'text-red-500'
                                    }
                                >
                                    {passwordRules.number(password) ? '✓' : '✕'}{' '}
                                    At least 1 numeric character
                                </li>
                                <li
                                    className={
                                        passwordRules.special(password)
                                            ? 'text-green-600'
                                            : 'text-red-500'
                                    }
                                >
                                    {passwordRules.special(password)
                                        ? '✓'
                                        : '✕'}{' '}
                                    At least 1 special character ($, %, @, ...)
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <p className="my-4 text-sm">
                    A confirmation email and Credentials will be sent to the
                    provided email addresses (Organization Owner/Administrator).
                </p>
                <div>
                    {isRegisterUserMutationError && (
                        <p
                            dangerouslySetInnerHTML={{
                                __html:
                                    (registerUserMutationError as any)?.data
                                        ?.message || 'Login failed',
                            }}
                            className="mt-2 text-start text-sm text-red-500"
                        />
                    )}
                </div>

                <div className="flex justify-end rounded-b-[20px] border-t border-opacity-0 pt-6">
                    <div className="w-full md:w-2/12">
                        <Button
                            type="submit"
                            variant={'submit'}
                            className="w-full"
                            disabled={isRegisterUserMutationLoading}
                        >
                            {isRegisterUserMutationLoading ? (
                                <LoaderIcon className="size-5 animate-spin" />
                            ) : (
                                'Submit'
                            )}
                        </Button>
                    </div>
                </div>
            </form>
        </>
    );
}
