'use client';

import Head from 'next/head';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import EmployeeHistory from './employee-history';
import JobAdvertisementCard from './job-advertisment-card';
import JobApplicationHistoryCard from './application-history-card';
import { useGetEmployeeProfileDataQuery } from '@/store/api-slices/professionals/profile/profile-api';
import Loader from '@/components/ui/loader';
import {
    EmploymentHistory,
    JobAdvertisement,
    JobApplicationHistory,
} from '@/types/types';

export default function EmployeeManagement({ id }: { id: string }) {
    const [currentEmploymentOpen, setCurrentEmploymentOpen] = useState(true);
    const [employmentHistoryOpen, setEmploymentHistoryOpen] = useState(true);
    const [jobApplicationHistoryOpen, setJobApplicationHistoryOpen] =
        useState(true);

    const { data, isLoading, isFetching } = useGetEmployeeProfileDataQuery({
        id,
    });

    const employeeData = data?.data;

    if (isFetching && isLoading) {
        return <Loader visible />;
    }

    return (
        <div className="min-h-screen">
            <Head>
                <title>Medical Jobs Portal</title>
                <meta
                    name="description"
                    content="Medical professional job portal"
                />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <main className="mx-auto max-w-7xl py-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Left Section - Employment & Applications */}
                    <div className="space-y-6 lg:col-span-2">
                        {/* Current Employment */}
                        <div>
                            <div
                                className="flex cursor-pointer items-center justify-start gap-4"
                                onClick={() =>
                                    setCurrentEmploymentOpen(
                                        !currentEmploymentOpen,
                                    )
                                }
                            >
                                <h2 className="text-xl font-semibold">
                                    Current Employment
                                </h2>
                                <ChevronDown
                                    className={`h-5 w-5 transition-transform ${currentEmploymentOpen ? 'rotate-180 transform' : ''}`}
                                />
                            </div>

                            {currentEmploymentOpen && (
                                <div className="mt-4 w-full lg:w-3/4">
                                    <div className="flex items-start rounded-lg bg-blue-600 p-4 text-white">
                                        <div className="mt-2 w-full rounded-xl border border-white border-opacity-50 bg-white bg-opacity-30 px-3 py-3 lg:px-6">
                                            <div className="flex items-start justify-start">
                                                <div className="mr-4 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white text-lg font-bold text-blue-600">
                                                    <Image
                                                        src={'/dummyImahe'}
                                                        alt="Profile"
                                                        width={100}
                                                        height={100}
                                                    />
                                                </div>
                                                <div className="flex w-full items-start justify-between">
                                                    <div>
                                                        <h3 className="text-sm font-semibold lg:text-lg">
                                                            {
                                                                employeeData
                                                                    ?.employee_details
                                                                    ?.designation
                                                            }
                                                        </h3>
                                                        <p className="text-blue-100">
                                                            {
                                                                employeeData
                                                                    ?.employee_details
                                                                    ?.organization
                                                            }
                                                        </p>
                                                    </div>
                                                    <div className="text-xs text-blue-100 lg:text-sm">
                                                        {
                                                            employeeData
                                                                ?.employee_details
                                                                ?.time
                                                        }
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex-grow">
                                                <p className="mt-2 text-sm">
                                                    {
                                                        employeeData
                                                            ?.employee_details
                                                            ?.description
                                                    }
                                                </p>

                                                <div className="mt-4 text-right">
                                                    <Button
                                                        size={'sm'}
                                                        className="bg-white text-sm text-blue-600 hover:text-gray-400"
                                                    >
                                                        View
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Employment History */}
                        <div className="">
                            <div
                                className="flex cursor-pointer items-center justify-start gap-4"
                                onClick={() =>
                                    setEmploymentHistoryOpen(
                                        !employmentHistoryOpen,
                                    )
                                }
                            >
                                <h2 className="text-xl font-semibold">
                                    Employment History
                                </h2>
                                <ChevronDown
                                    className={`h-5 w-5 transition-transform ${employmentHistoryOpen ? 'rotate-180 transform' : ''}`}
                                />
                            </div>

                            {employmentHistoryOpen && (
                                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                                    {employeeData?.Employment_history?.map(
                                        (history: EmploymentHistory) => (
                                            <EmployeeHistory
                                                key={history.id}
                                                history={history}
                                            />
                                        ),
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Job Application History */}
                        <div className="">
                            <div
                                className="flex cursor-pointer items-center justify-start gap-4"
                                onClick={() =>
                                    setJobApplicationHistoryOpen(
                                        !jobApplicationHistoryOpen,
                                    )
                                }
                            >
                                <h2 className="text-xl font-semibold">
                                    Job Application History
                                </h2>
                                <ChevronDown
                                    className={`h-5 w-5 transition-transform ${jobApplicationHistoryOpen ? 'rotate-180 transform' : ''}`}
                                />
                            </div>

                            {jobApplicationHistoryOpen && (
                                <div className="mt-4 space-y-3">
                                    {employeeData?.job_Application_history?.map(
                                        (
                                            application: JobApplicationHistory,
                                        ) => (
                                            <JobApplicationHistoryCard
                                                key={application.id}
                                                application={application}
                                            />
                                        ),
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Section - Job Advertisements */}
                    <div className="lg:col-span-1">
                        <h2 className="mb-4 text-xl font-semibold">
                            Job Advertisements
                        </h2>
                        <div className="space-y-4">
                            {/* Job Ads */}
                            {employeeData?.job_advertisement?.map(
                                (
                                    advertisements: JobAdvertisement,
                                    index: number,
                                ) => (
                                    <JobAdvertisementCard
                                        key={index}
                                        advertisements={advertisements}
                                    />
                                ),
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
