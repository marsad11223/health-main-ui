import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import Loader from '@/components/ui/loader';
import FormInputComponent from '@/components/ui/form-input-component';
import { useForm } from 'react-hook-form';
import { licenseDetails, LicenseDetails } from '@/lib/constants/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown } from 'lucide-react';
import React from 'react';
import Link from 'next/link';
import { ROUTES } from '@/lib/constants/routes';

export default function PinActivationForm() {
    const router = useRouter();
    const [selectedLicensingBody, setLicensingBody] = React.useState<string>(
        'Kenya Medical Practitioners and Dentists Council',
    );
    const [isChecked, setIsChecked] = React.useState(false);

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        setIsChecked(!isChecked);
    };

    const form = useForm<LicenseDetails>({
        resolver: zodResolver(licenseDetails),
        defaultValues: { licenseNumber: '', licensingBody: '' },
    });

    const {
        //handlePinActivation,
        isActivatePinMutationLoading,
        isActivatePinMutationError,
        ActivatePinMutationError,
    } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = form;

    const submit = async (data: any) => {
        console.log('submit ~ data:', data);
        router.push(ROUTES.authentication.registrationComplete);
    };

    //const moveToTop = pathname.startsWith('/professionals') && action == null;
    const moveToTop = true;

    return (
        <>
            <div
                className={`items-center ${moveToTop ? 'mt-10 justify-start' : 'justify-center'} flex h-screen w-full flex-col`}
            >
                <div className="mx-auto flex h-full w-full flex-col items-center justify-center rounded-lg bg-white px-6 md:h-[540px] md:w-[540px]">
                    <p className="text-center text-sm text-[#344054] opacity-70">
                        Please select an appropriate licensing body below that
                        you belong to then enter your license number to proceed
                    </p>
                    <form
                        id="pin-form"
                        className="mt-10 space-y-5 md:w-[460px]"
                        onSubmit={handleSubmit(submit)}
                    >
                        <div className="flex w-full flex-col justify-center space-x-2">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        className="w-full"
                                        variant={'outline'}
                                    >
                                        <div className="flex w-full flex-row items-center justify-between">
                                            <span className="text-[#667085]">
                                                {selectedLicensingBody}
                                            </span>
                                            <ChevronDown strokeWidth={2} />
                                        </div>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-64">
                                    <DropdownMenuItem
                                        className="focus:bg-inherit focus:text-black"
                                        onClick={() =>
                                            setLicensingBody(
                                                'Kenya Medical Practitioners and Dentists Council',
                                            )
                                        }
                                    >
                                        <div className="w-full">
                                            Kenya Medical Practitioners and
                                            Dentists Council
                                        </div>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                        className="focus:bg-inherit focus:text-black"
                                        onClick={() =>
                                            setLicensingBody(
                                                'Kenya Medical Practitioners and Dentists Council',
                                            )
                                        }
                                    >
                                        <div className="w-full">
                                            Kenya Medical Practitioners and
                                            Dentists Council
                                        </div>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <div className="mt-4">
                                <FormInputComponent
                                    id="licenseNumber"
                                    label="License Number"
                                    placeholder="Enter your License Number"
                                    type={'text'}
                                    error={errors.licenseNumber?.message}
                                    {...register('licenseNumber')}
                                />
                            </div>
                            <div
                                className="mx-6 mb-4 mt-5 flex cursor-pointer flex-row items-start rounded-xl bg-[#23B59C33] p-5"
                                onClick={() => setIsChecked(!isChecked)}
                            >
                                <input
                                    id="emailConfirmation"
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={handleCheckboxChange}
                                    className={`mr-2 h-5 min-w-5 appearance-none rounded-[4px] border border-[#D0D5DD] ${isChecked ? 'bg-blue-500' : 'bg-white'}`}
                                />
                                <p className="text-base">
                                    By proceeding, you agree to our{' '}
                                    <Link href="#">Terms and Conditions</Link>{' '}
                                    and <Link href="#">Privacy Policy</Link>,
                                    consenting to the collection, use, and
                                    sharing of your information as described
                                    therein
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 w-full">
                            <Button
                                type="submit"
                                variant={'submit'}
                                className="w-full"
                            >
                                {isActivatePinMutationLoading ? (
                                    <Loader visible />
                                ) : (
                                    'Proceed'
                                )}
                            </Button>
                            {isActivatePinMutationError && (
                                <p className="mt-2 text-center text-sm text-red-500">
                                    {(ActivatePinMutationError as any)?.data
                                        ?.message || 'Pin Activation failed'}
                                </p>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
