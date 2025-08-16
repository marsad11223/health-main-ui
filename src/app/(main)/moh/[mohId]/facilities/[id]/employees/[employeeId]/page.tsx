'use client';
import { StatusBadge } from '@/components/common/status-badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    useGetMOHEmployeeQuery,
    useGetMOHFacilityQuery,
} from '@/store/api-slices/moh/moh-facilities-api';
import { Loader2Icon } from 'lucide-react';
import Link from 'next/link';
import { use } from 'react';
import { File } from '@/assets/svgs';

const MOHFacilityEmployeePage = ({
    params,
}: {
    params: Promise<{ id: number; employeeId: number; mohId: string }>;
}) => {
    const { id: facilityId, employeeId, mohId } = use(params);

    const { data: facility } = useGetMOHFacilityQuery(
        { facilityId: facilityId ?? 0 },
        { skip: !facilityId, refetchOnMountOrArgChange: true },
    );

    const { data: employee, isLoading } = useGetMOHEmployeeQuery(
        { facilityId: facilityId ?? 0, employeeId: employeeId ?? 0 },
        { skip: !(facilityId && employeeId), refetchOnMountOrArgChange: true },
    );

    return (
        <div>
            <div className="container pt-4 md:pt-10">
                <div className="my-6">
                    <h3 className="text-2xl font-bold">
                        {facility?.data?.facilityName}
                    </h3>
                    <p className="text-base font-semibold text-[#8C8C8C]">
                        Detailed View of Health Professional
                    </p>
                </div>
                {isLoading && (
                    <div className="flex flex-1 items-center justify-center">
                        <Loader2Icon className="size-6 animate-spin" />
                    </div>
                )}

                {employee && employee.data && (
                    <form className="text-left">
                        <div className="rounded-lg bg-white p-1 sm:p-4">
                            <div className="space-y-4 rounded-xl p-1 sm:p-3">
                                <section className="rounded-lg border border-gray-200 p-4">
                                    <h3 className="font-bold">
                                        Personal Details
                                    </h3>
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs font-light text-[#475467] sm:text-sm sm:font-semibold">
                                            See all the licensee personal
                                            details below
                                        </p>

                                        <StatusBadge>
                                            {employee?.data?.status}
                                        </StatusBadge>
                                    </div>

                                    <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <Input
                                                id={'21'}
                                                placeholder={'Name'}
                                                type={'text'}
                                                label="Name"
                                                name="name"
                                                defaultValue={
                                                    employee?.data?.fullName
                                                }
                                                labelClasses="mb-1 block text-sm text-gray-700"
                                            />
                                        </div>
                                        <div>
                                            <Input
                                                id={'21'}
                                                placeholder={'Street 2'}
                                                type={'text'}
                                                label="Address"
                                                name="address"
                                                defaultValue={
                                                    employee?.data?.address
                                                }
                                                labelClasses="mb-1 block text-sm text-gray-700"
                                            />
                                        </div>

                                        <div>
                                            <Input
                                                id={'21'}
                                                placeholder={'email@gmail.com'}
                                                type={'email'}
                                                label="Email Address"
                                                name="name"
                                                defaultValue={
                                                    employee?.data?.emailAddress
                                                }
                                                labelClasses="mb-1 block text-sm text-gray-700"
                                            />
                                        </div>

                                        <div>
                                            <Input
                                                id={'21'}
                                                placeholder={'0712345678'}
                                                type={'text'}
                                                name="phone"
                                                label=" Phone Number"
                                                defaultValue={
                                                    employee?.data?.phoneNumber
                                                }
                                                labelClasses="mb-1 block text-sm text-gray-700"
                                            />
                                        </div>
                                    </div>
                                </section>

                                <section className="rounded-lg border border-gray-200 p-4">
                                    <h3 className="font-bold">
                                        Identification Details
                                    </h3>
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs font-light text-[#475467] sm:text-sm sm:font-semibold">
                                            See all the licensee identification
                                            details below
                                        </p>
                                    </div>
                                    <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <Input
                                                id={'21'}
                                                placeholder={'0712345678'}
                                                type={'number'}
                                                label="ID No"
                                                name="idNumber"
                                                defaultValue={
                                                    employee?.data?.idNumber
                                                }
                                                labelClasses="mb-1 block text-sm text-gray-700"
                                            />
                                        </div>

                                        <div>
                                            <Input
                                                id={'21'}
                                                placeholder={'Kenya'}
                                                type={'text'}
                                                name="country"
                                                label="Country of Residence"
                                                defaultValue={
                                                    employee?.data
                                                        ?.countryOfResidence
                                                }
                                                labelClasses="mb-1 block text-sm text-gray-700"
                                            />
                                        </div>

                                        <div>
                                            <Input
                                                id={'21'}
                                                placeholder={'Kenya'}
                                                type={'text'}
                                                name="nationality"
                                                label="Nationality"
                                                defaultValue={
                                                    employee?.data?.nationality
                                                }
                                                labelClasses="mb-1 block text-sm text-gray-700"
                                            />
                                        </div>

                                        <div>
                                            <Input
                                                id={'21'}
                                                placeholder={'Nairobi'}
                                                type={'text'}
                                                name="city"
                                                label="City"
                                                defaultValue={
                                                    employee?.data?.city
                                                }
                                                labelClasses="mb-1 block text-sm text-gray-700"
                                            />
                                        </div>
                                    </div>
                                </section>

                                <section className="rounded-lg border border-gray-200 p-4">
                                    <h3 className="text-lg font-bold">
                                        Professional Details
                                    </h3>
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs font-light text-[#475467] sm:text-sm sm:font-semibold">
                                            See all the licensee professional
                                            identification details below
                                        </p>
                                    </div>
                                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <Input
                                                id={'21'}
                                                placeholder={'officer'}
                                                type={'text'}
                                                name="category"
                                                label="Category of Practice"
                                                defaultValue={
                                                    employee?.data
                                                        ?.categoryOfPractice
                                                }
                                                labelClasses="mb-1 block text-sm text-gray-700"
                                            />
                                        </div>

                                        <div>
                                            <Input
                                                id={'21'}
                                                placeholder={
                                                    'University of Nairobi'
                                                }
                                                type={'text'}
                                                name="institute"
                                                label="Institute of graduation"
                                                defaultValue={
                                                    employee?.data
                                                        ?.institutionOfGraduation
                                                }
                                                labelClasses="mb-1 block text-sm text-gray-700"
                                            />{' '}
                                        </div>

                                        <div>
                                            <Input
                                                id={'21'}
                                                placeholder={
                                                    'Bsc. Computer Science'
                                                }
                                                type={'text'}
                                                name="degree"
                                                label="Degree"
                                                defaultValue={
                                                    employee?.data?.degree
                                                }
                                                labelClasses="mb-1 block text-sm text-gray-700"
                                            />
                                        </div>

                                        <div>
                                            <Input
                                                id={'21'}
                                                placeholder={'Nairobi Hospital'}
                                                type={'text'}
                                                name="place"
                                                label="Place of Practice"
                                                defaultValue={
                                                    employee?.data
                                                        ?.placeOfPractice
                                                }
                                                labelClasses="mb-1 block text-sm text-gray-700"
                                            />
                                        </div>
                                    </div>
                                </section>

                                <section className="rounded-lg border border-gray-200 p-4">
                                    <h3 className="text-lg font-bold">
                                        License Details
                                    </h3>
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs font-light text-[#475467] sm:text-sm sm:font-semibold">
                                            See all the License details below
                                        </p>
                                    </div>
                                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <Input
                                                id={'21'}
                                                placeholder={'LN0712345678'}
                                                type={'text'}
                                                name="license"
                                                label="License"
                                                defaultValue={
                                                    employee?.data?.licenseNo
                                                }
                                                labelClasses="mb-1 block text-sm text-gray-700"
                                            />
                                        </div>

                                        <div>
                                            <Input
                                                id={'21'}
                                                placeholder={'KES 12,000'}
                                                type={'text'}
                                                name="fees"
                                                label="License fees paid"
                                                defaultValue={
                                                    employee?.data
                                                        ?.licenseFeePaid
                                                }
                                                labelClasses="mb-1 block text-sm text-gray-700"
                                            />
                                        </div>

                                        <div>
                                            <Input
                                                id={'21'}
                                                placeholder={'Health care'}
                                                type={'text'}
                                                name="type"
                                                label="License Type:"
                                                defaultValue={
                                                    employee?.data?.licenseType
                                                }
                                            />
                                        </div>
                                        <div className="flex items-end justify-start gap-2">
                                            <div>
                                                <Input
                                                    id={'21'}
                                                    placeholder={'Health care'}
                                                    type={'text'}
                                                    name="type"
                                                    label="Expiry date"
                                                    defaultValue={
                                                        employee?.data
                                                            ?.expiryDate
                                                    }
                                                    labelClasses="mb-1 block text-sm text-gray-700"
                                                />
                                            </div>
                                            <div className="flex flex-col items-start">
                                                <p className="block font-medium text-gray-700 dark:text-gray-100">
                                                    Days Left
                                                </p>

                                                <StatusBadge>
                                                    {employee?.data?.daysLeft}{' '}
                                                    Days
                                                </StatusBadge>
                                            </div>
                                        </div>

                                        <div>
                                            <Input
                                                id={'21'}
                                                placeholder={'12/12/2021'}
                                                type={'text'}
                                                label="Date of Issuance Country of Residence"
                                                name="date"
                                                defaultValue={
                                                    employee?.data
                                                        ?.licenseIssuanceDate
                                                }
                                                labelClasses="mb-1 block text-sm text-gray-700"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div>
                                            <div className="mt-2 flex items-center justify-between">
                                                <p className="mb-1 text-sm text-gray-700">
                                                    Accompanying
                                                    Documentation{' '}
                                                </p>
                                            </div>
                                            <div className="grid grid-cols-1 gap-4 rounded-lg border border-gray-200 object-cover p-4">
                                                <div className="flex items-end justify-start gap-2">
                                                    <File className="h-8" />

                                                    <p>
                                                        Felix Omondi License.pdf
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            </div>

                            <div className="flex justify-end pb-4">
                                <Link
                                    href={`/moh/${mohId}/facilities/${facilityId}`}
                                >
                                    <Button
                                        className="mt-6 min-w-40"
                                        size={'lg'}
                                    >
                                        Back
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default MOHFacilityEmployeePage;
