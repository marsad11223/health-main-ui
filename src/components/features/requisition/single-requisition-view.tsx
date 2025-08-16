'use client';
import { StatusBadge } from '@/components/common/status-badge';
import DashboardStatsCard from '@/components/features/dashboard/home/dashboard-stats-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { ChevronDown, User, UploadCloud } from 'lucide-react';
import RequisitionDeclineDialog from './requisition-decline-dialog';
import { useEffect, useMemo, useState } from 'react';
// import { Alert, AlertDescription } from '@/components/ui/alert';
// import { InfoIcon } from 'lucide-react';
import { FacilityRequisitionAddItemDialog } from './facility-requisition-add-item-dialog';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
    useGetRequisitionsQuery,
    useUpdateWorkflowStatusMutation,
} from '@/store/api-slices/facility/requisitions/api';
import { useParams } from 'next/navigation';
import Loader from '@/components/ui/loader';
import { format, formatDistanceToNow } from 'date-fns';
import { toast } from 'sonner';
import TiptapEditor from '@/components/common/rich-text-editor';

import {
    useAddRequisitionCommentMutation,
    useGetCommentsListQuery,
} from '@/store/api-slices/moh/programs/uhc/requisitions/api';
import { useUploadAttachmentsMutation } from '@/store/api-slices/attachments/attachments-slice';

import { SingleRequisition } from '@/types/types';
import { FacilityRequisitionWorkflowState } from '@/lib/constants';

export function SingleRequisitionView() {
    const params = useParams();
    // const router = useRouter();
    const [facilityDetails, setFacilityDetails] = useState<
        { label: string; value: any }[]
    >([]);
    const [requisitionDetails, setRequisitionDetails] = useState<
        { label: string; value: any }[]
    >([]);

    const [openDeclineDialog, setOpenDeclineDialog] = useState(false);
    const [openAddItemDialog, setOpenAddItemDialog] = useState(false);
    const [openActivityLogs, setOpenActivityLogs] = useState(false);
    const [addComment, { isLoading: isCommentLoading, isError, error }] =
        useAddRequisitionCommentMutation();

    // State to track selected files for upload
    const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);

    const [
        uploadAttachments,
        { isLoading: isFileUploadLoading, error: fileUploadError },
    ] = useUploadAttachmentsMutation();

    const id = params.id as string;

    const [updateWorkflowStatus, { isLoading: isUpdatingStatus }] =
        useUpdateWorkflowStatusMutation();
    const { data, isLoading, isFetching } = useGetRequisitionsQuery({
        id,
    });
    const { data: commentsData, isLoading: isCommentListLoading } =
        useGetCommentsListQuery({ id });
    const commentsResponse = commentsData?.emailResponse?.data || {};
    const requisition = data as SingleRequisition;

    useEffect(() => {
        if (requisition) {
            setFacilityDetails([
                {
                    label: 'Name',
                    value:
                        requisition.data.data.healthFacility.facilityName || '',
                },
                {
                    label: 'Administrator',
                    value:
                        requisition.data.data.healthFacility.facilityOwner ||
                        '',
                },
                {
                    label: 'Type',
                    value:
                        requisition.data.data.healthFacility.facilityType || '',
                },
                {
                    label: 'Address',
                    value: requisition.data.data.healthFacility.address || '',
                },
                {
                    label: 'Registration Number',
                    value:
                        requisition.data.data.healthFacility.facilityId || '',
                },
                {
                    label: 'Phone Number',
                    value: requisition.data.data.healthFacility.phone || '',
                },
                {
                    label: 'KEPH Level',
                    value:
                        requisition.data.data.healthFacility.kephlLevel || '',
                },
                {
                    label: 'MFL Code',
                    value:
                        requisition.data.data.healthFacility.facilityMfl || '',
                },
            ]);

            setRequisitionDetails([
                {
                    label: 'Requisition Number',
                    value: requisition?.data.data.name || '',
                },
                {
                    label: 'Date of Requisition',
                    value:
                        format(
                            new Date(requisition.data.data.creation),
                            'dd MMM yyyy',
                        ) || '',
                },
                {
                    label: 'Name of Requester',
                    value:
                        requisition?.data.data.requesterDetails.fullName || '',
                },
                {
                    label: 'Designation',
                    value:
                        requisition?.data.data.requesterDetails.designation ||
                        '',
                },
                {
                    label: 'Item Name',
                    value: requisition?.data.data.deviceRequested || '',
                },
            ]);
        }
    }, [requisition]);

    const showApproveButton = useMemo(() => {
        // If url includes is 'facility/' then don't show approve button
        // if url includes 'facility-owner/' and workflow state is 'Facility Submission' then show approve button otherwise hide it
        // if url includes 'facility-owner/' and workflow state is 'Sub County Approval' then show approve button otherwise hide it
        // uf url include 'moh/' and workflow state is 'DHA Approval' then show approve button otherwise hide it
        const pathname = window.location.pathname;
        if (pathname.includes('facility/')) {
            return false;
        } else if (
            pathname.includes('facility-owner/') &&
            (requisition?.data.data.workflowState ===
                FacilityRequisitionWorkflowState.SUB_COUNTY_APPROVED ||
                requisition?.data.data.workflowState ===
                    FacilityRequisitionWorkflowState.SUBMITTED)
        ) {
            return true;
        } else if (
            pathname.includes('moh/') &&
            requisition?.data.data.workflowState ===
                FacilityRequisitionWorkflowState.COUNTY_APPROVED
        ) {
            return true;
        }
    }, [requisition]);

    if (isLoading || isFetching) {
        return (
            <div className="flex items-center justify-center py-6">
                <Loader visible />
            </div>
        );
    }

    const handleAddComent = async (comment: string) => {
        const payload = {
            id,
            document_type: 'Requisition',
            comment,
        };
        await addComment({
            payload,
        })
            .unwrap()
            .then((result) => {
                console.log('Comment added successfully:', result);
                // Optionally show a success message to the user
                toast.success('Comment added successfully');
            })
            .catch((err) => {
                console.error('Failed to add comment:', err);
                const errorMessage =
                    err?.data?.message ||
                    err?.message ||
                    'An unexpected error occurred while adding the comment.';
                toast.error(errorMessage);
            });
    };
    // Move Upload button handler out of JSX
    const handleUploadClick = async () => {
        if (!selectedFiles || selectedFiles.length === 0) {
            toast.error('Please select files to upload.');
            return;
        }

        const formData = new FormData();
        formData.append('id', id);
        formData.append('agent', 'DHABP00681'); // Replace with actual value
        formData.append(
            'document_category',
            'Health Automation Device Request',
        );

        Array.from(selectedFiles).forEach((file, index) => {
            formData.append(`REQ_${id}_${index}`, file);
        });

        try {
            const result = await uploadAttachments(formData).unwrap();
            toast.success('Documents uploaded successfully');
            console.log('Uploaded docs response:', result);
        } catch (err) {
            console.error('Error uploading documents:', err);
            const errorMessage =
                (fileUploadError as any)?.data?.message ||
                (fileUploadError as any)?.message ||
                (err as any)?.message ||
                'An unexpected error occurred while uploading documents.';
            toast.error(errorMessage);
        }
    };

    return (
        <main className="container pt-4 md:pt-10">
            <div className="grid grid-cols-[312px_1fr] gap-8">
                <div className="rounded-lg bg-white p-4">
                    <div className="flex items-center gap-4">
                        <div className="size-10 shrink-0 grow-0 rounded-full bg-gray-200" />
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900">
                                {requisition?.data.data.healthFacility
                                    .facilityName || 'Requisition Details'}
                            </h2>
                            <p className="text-sm text-gray-500">
                                {
                                    requisition.data.data.healthFacility
                                        .facilityId
                                }
                            </p>
                        </div>
                    </div>
                    {/* <hr className="my-5" />
                    <div className="space-y-2">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Facility&apos;s Action Status
                        </h2>
                        <StatusBadge variant={'success'}>Submitted</StatusBadge>
                    </div> */}
                    <hr className="my-5" />
                    <div className="space-y-2">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Workflow Status
                        </h2>
                        <StatusBadge variant={'warning'}>
                            {requisition?.data.data.workflowState || 'Pending'}
                        </StatusBadge>
                    </div>
                    <hr className="my-5" />
                    <div className="py-4">
                        <ul className="space-y-11">
                            {Object.entries(
                                FacilityRequisitionWorkflowState,
                            ).map(([key, value], index) => {
                                const isActive =
                                    index <=
                                    Object.values(
                                        FacilityRequisitionWorkflowState,
                                    ).findIndex(
                                        (state) =>
                                            state ===
                                            requisition?.data.data
                                                .workflowState,
                                    );
                                return (
                                    <li
                                        key={key}
                                        className="flex items-center gap-3"
                                    >
                                        <div className="relative flex size-6 items-center justify-center rounded-full bg-gray-50">
                                            {isActive ? (
                                                // <CheckCircle2 className="size-5 text-primary" />
                                                <div className="size-1.5 rounded-lg bg-primary outline outline-2 outline-offset-4 outline-primary" />
                                            ) : (
                                                <div className="size-1.5 rounded-lg bg-gray-300 outline outline-2 outline-offset-4 outline-gray-300" />
                                            )}

                                            {index === 0 ? null : (
                                                <div
                                                    className={cn(
                                                        'absolute bottom-full h-11 w-0.5 bg-primary',
                                                        isActive
                                                            ? 'bg-primary'
                                                            : 'bg-gray-300',
                                                    )}
                                                ></div>
                                            )}
                                        </div>
                                        <p
                                            className={cn(
                                                'text-sm font-semibold',
                                                isActive
                                                    ? 'text-primary'
                                                    : 'text-gray-600',
                                            )}
                                        >
                                            {value}
                                        </p>
                                    </li>
                                );
                            })}

                            {/* {STEPS.map((step, index) => (
                                <li
                                    key={index}
                                    className="flex items-center gap-3"
                                >
                                    <div className="relative flex size-6 items-center justify-center rounded-full bg-gray-50">
                                        {step.status === 'processed' ? (
                                            <CheckCircle2 className="size-5 text-primary" />
                                        ) : step.status === 'processing' ? (
                                            <div className="size-1.5 rounded-lg bg-primary outline outline-2 outline-offset-4 outline-primary" />
                                        ) : (
                                            <div className="size-1.5 rounded-lg bg-gray-300 outline outline-2 outline-offset-4 outline-gray-300" />
                                        )}

                                        {index === STEPS.length - 1 ? null : (
                                            <div
                                                className={cn(
                                                    'absolute top-full h-11 w-0.5 bg-primary',
                                                    step.status === 'processed'
                                                        ? 'bg-primary'
                                                        : 'bg-gray-300',
                                                )}
                                            ></div>
                                        )}
                                    </div>
                                    <p
                                        className={cn(
                                            'text-sm font-semibold',
                                            step.status === 'processing'
                                                ? 'text-primary'
                                                : 'text-gray-600',
                                        )}
                                    >
                                        {step.label}
                                    </p>
                                </li>
                            ))} */}
                        </ul>
                    </div>
                    {/* <hr className="my-5" />
                    <div className="rounded-lg bg-gray-100 p-4 text-sm">
                        <p className="font-semibold">Audit Trail Log</p>
                        <ul className="mt-4 space-y-4 text-gray-500">
                            <li>
                                <p className="font-semibold">Created By:</p>
                                <p>Mark Johnson</p>
                            </li>
                            <li>
                                <p className="font-semibold">Declined By:</p>
                                <p>Mark Johnson</p>
                            </li>
                            <li>
                                <p className="font-semibold">
                                    Last Reviewed By:
                                </p>
                                <p>Mark Johnson</p>
                            </li>
                        </ul>
                    </div> */}
                </div>
                <div className="py-4">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Facility Overview
                    </h2>
                    <p className="text-sm text-gray-500">
                        Overview of key facility insights.
                    </p>
                    <section className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                        <DashboardStatsCard
                            title="Number of Health Workers"
                            value={String(
                                requisition.data.data.healthFacility
                                    .numberOfMedicalStaff || 0,
                            )}
                        />
                        <DashboardStatsCard
                            title="Number of Service Points"
                            value={String(
                                requisition.data.data.healthFacility
                                    .numberOfSupportStaff || 0,
                            )}
                        />
                        <DashboardStatsCard
                            title="Number of Stations"
                            value={String(
                                requisition.data.data.healthFacility
                                    .numberOfRooms || 0,
                            )}
                        />
                    </section>

                    <section className="space-y-4">
                        <div className="mt-5 flex cursor-pointer flex-col justify-between rounded-xl bg-white p-6">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Facility Details
                            </h3>
                            <p className="text-sm text-gray-500">
                                See facility details below.
                            </p>
                            <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-2">
                                {facilityDetails.map((detail) => (
                                    <div
                                        key={detail.label}
                                        className="space-y-2"
                                    >
                                        <Label className="text-gray-500">
                                            {detail.label}
                                        </Label>
                                        <Input value={detail.value} disabled />
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="mt-5 flex cursor-pointer flex-col justify-between space-y-6 rounded-xl bg-white p-6">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Requisitions Details
                                </h3>
                                <p className="text-sm text-gray-500">
                                    Kindly see below all details pertaining to
                                    this requisition
                                </p>
                            </div>
                            <div className="grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-2">
                                {requisitionDetails.map((detail) => (
                                    <div
                                        key={detail.label}
                                        className="space-y-2"
                                    >
                                        <Label className="text-gray-500">
                                            {detail.label}
                                        </Label>
                                        <Input value={detail.value} disabled />
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-2">
                                <Label>Requested Items</Label>
                                <Table className="rounded-lg border">
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>
                                                Service Delivery Point
                                            </TableHead>
                                            <TableHead>
                                                Number of Stations
                                            </TableHead>
                                            <TableHead>
                                                Devices Requested
                                            </TableHead>
                                            <TableHead>
                                                Devices At Hand
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {requisition.data.data.servicePointBreakdown.map(
                                            (detail: any, index: number) => (
                                                <TableRow key={index}>
                                                    <TableCell>
                                                        {
                                                            detail.serviceDeliveryPoint
                                                        }
                                                    </TableCell>
                                                    <TableCell>
                                                        {
                                                            detail.numberOfServiceDesks
                                                        }
                                                    </TableCell>
                                                    <TableCell></TableCell>
                                                    <TableCell></TableCell>
                                                </TableRow>
                                            ),
                                        )}
                                    </TableBody>
                                </Table>
                            </div>

                            {/* TODO: Alert hidden for now. make it visible according to the data */}
                            {/* <Alert className="mb-4 mt-4 flex w-full flex-col items-center gap-2.5 border-[#0270BD] bg-[#E6FBFB] px-3 py-3 md:flex-row">
                                <div className="flex-shrink-0">
                                    <div className="bg-yellow-25 flex h-14 w-14 items-center justify-center rounded-full">
                                        <InfoIcon className="h-7 w-7 text-[#0270BD]" />
                                    </div>
                                </div>
                                <AlertDescription className="text-sm leading-7 text-[#0270BD]">
                                    <span className="font-semibold">
                                        Exceeding Requested Items
                                    </span>{' '}
                                    <br />
                                    The quantity of items requested exceeds the
                                    allocated service points. Please refer to
                                    the justification provided below, to guide
                                    your decision on whether to approve or
                                    decline the requisition.
                                </AlertDescription>
                            </Alert> */}
                            <div className="space-y-2">
                                <Label>Additional Notes</Label>
                                <Textarea
                                    placeholder="Additional Notes here."
                                    value={
                                        requisition?.data.data.justification ||
                                        ''
                                    }
                                    disabled
                                />
                            </div>

                            {id && (
                                <div className="flex flex-row items-end gap-4 space-y-2">
                                    <div className="space-y-2">
                                        <Label>Accompanying Documents</Label>
                                        <Input
                                            type="file"
                                            multiple
                                            onChange={(e) =>
                                                setSelectedFiles(e.target.files)
                                            }
                                            className="w-96"
                                        />
                                    </div>
                                    <Button
                                        className="mt-2 flex items-center gap-2"
                                        onClick={handleUploadClick}
                                        disabled={isFileUploadLoading}
                                    >
                                        <UploadCloud className="size-4" />
                                        {isFileUploadLoading
                                            ? 'Uploading...'
                                            : 'Upload'}
                                    </Button>
                                </div>
                            )}
                        </div>
                        {requisition.data.data.deliveryNotes.length > 0 && (
                            <div className="mt-5 flex cursor-pointer flex-col justify-between rounded-xl bg-white p-6">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Delivery Notes
                                </h3>
                                <p className="text-sm text-gray-500">
                                    View all delivery notes linked to this
                                    requisition
                                </p>

                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Note ID</TableHead>
                                            <TableHead>
                                                Date of Dispatch
                                            </TableHead>
                                            <TableHead>County</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Action</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell>12345</TableCell>
                                            <TableCell>12/05/2025</TableCell>
                                            <TableCell>
                                                Nairobi County
                                            </TableCell>
                                            <TableCell>
                                                <StatusBadge
                                                    variant={'warning'}
                                                >
                                                    dispatched
                                                </StatusBadge>
                                            </TableCell>
                                            <TableCell>
                                                <Button
                                                    size={'sm'}
                                                    variant={'ghost'}
                                                    className="text-primary"
                                                >
                                                    View
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </div>
                        )}
                        <div className="mx-auto mt-10 w-full">
                            <TiptapEditor
                                onChange={handleAddComent}
                                isLoading={isCommentLoading}
                                isError={isError}
                                error={
                                    ((error as any)?.message as string) || ''
                                }
                            />
                            <Collapsible className="mt-5 rounded-xl bg-white p-6">
                                <CollapsibleTrigger className="flex w-full items-center justify-between text-left">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Comments
                                        <span className="ml-2 rounded-full bg-blue-600 px-2 py-0.5 text-sm text-white">
                                            {commentsResponse?.total_comments ||
                                                0}
                                        </span>
                                    </h3>
                                    <ChevronDown className="ml-auto transition-transform duration-200" />
                                </CollapsibleTrigger>
                                <CollapsibleContent>
                                    <p className="mt-1 text-sm text-gray-500">
                                        View all comments pertaining to this
                                        requisition
                                    </p>
                                    {isCommentListLoading ? (
                                        <Loader visible />
                                    ) : (
                                        <div className="mt-6 space-y-6">
                                            {commentsResponse?.comments?.map(
                                                (comment: any, ind: number) => (
                                                    <div
                                                        className="flex items-start gap-4"
                                                        key={ind}
                                                    >
                                                        <div className="flex size-10 items-center justify-center rounded-full bg-green-600 font-semibold text-white">
                                                            {comment?.user?.charAt(
                                                                0,
                                                            ) || 'U'}
                                                        </div>
                                                        <div>
                                                            <p className="font-semibold text-gray-900">
                                                                {comment?.user},{' '}
                                                                {
                                                                    comment?.designation
                                                                }{' '}
                                                                <span className="ml-2 text-sm font-normal text-gray-500">
                                                                    {formatDistanceToNow(
                                                                        new Date(
                                                                            comment.time,
                                                                        ),
                                                                        {
                                                                            addSuffix:
                                                                                true,
                                                                        },
                                                                    )}
                                                                </span>
                                                            </p>
                                                            <p
                                                                className="mt-1 text-sm text-gray-700"
                                                                dangerouslySetInnerHTML={{
                                                                    __html:
                                                                        comment.comment ||
                                                                        '',
                                                                }}
                                                            />
                                                        </div>
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    )}
                                </CollapsibleContent>
                            </Collapsible>
                        </div>
                        {requisition.data.data.activityLogs.length > 0 && (
                            <div className="mt-5 flex cursor-pointer flex-col justify-between rounded-xl bg-white p-6">
                                <Collapsible
                                    open={openActivityLogs}
                                    onOpenChange={setOpenActivityLogs}
                                >
                                    <CollapsibleTrigger className="flex w-full items-center justify-between text-left">
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-900">
                                                Activity Logs
                                            </h3>
                                            <p className="text-sm text-gray-500">
                                                View approval history and action
                                                records.
                                            </p>
                                        </div>

                                        <ChevronDown
                                            className={cn(
                                                'duration-200',
                                                openActivityLogs &&
                                                    'rotate-180',
                                            )}
                                        />
                                    </CollapsibleTrigger>

                                    <CollapsibleContent className="pt-6">
                                        <ul className="space-y-4">
                                            {requisition.data.data.activityLogs.map(
                                                (log, index) => (
                                                    <li
                                                        key={index}
                                                        className="flex gap-3"
                                                    >
                                                        <div className="flex flex-col items-center gap-2">
                                                            <div className="flex size-12 items-center justify-center rounded-full bg-primary text-white">
                                                                <User className="size-6" />
                                                            </div>
                                                            <div className="h-9 w-0.5 bg-primary" />
                                                        </div>
                                                        <div className="text-gray-600">
                                                            <p className="mt-3 text-xs">
                                                                {log.timestamp}
                                                            </p>
                                                            <p className="mt-2 font-semibold text-gray-700">
                                                                {log.action}
                                                            </p>
                                                            <p className="text-sm">
                                                                {log.details}
                                                            </p>
                                                            <p className="mt-1.5 text-sm">
                                                                {log.userName},{' '}
                                                                {log.user}
                                                            </p>
                                                        </div>
                                                    </li>
                                                ),
                                            )}
                                            {/* <li className="flex gap-3">
                                            <div className="flex flex-col items-center gap-2">
                                                <div className="flex size-12 items-center justify-center rounded-full bg-primary text-white">
                                                    <User className="size-6" />
                                                </div>
                                                <div className="h-9 w-0.5 bg-primary" />
                                            </div>
                                            <div className="text-gray-600">
                                                <p className="mt-3 text-xs">
                                                    12.06.2025, 10:34AM
                                                </p>
                                                <p className="mt-2 font-semibold text-gray-700">
                                                    Sub County Approval
                                                </p>
                                                <p className="mt-1.5 text-sm">
                                                    Dr. James, Sub County
                                                    Medical Officer
                                                </p>
                                            </div>
                                        </li> */}
                                        </ul>
                                    </CollapsibleContent>
                                </Collapsible>
                            </div>
                        )}
                    </section>

                    <div className="mt-8 flex items-center justify-between gap-2">
                        <Button
                            variant={'outline'}
                            onClick={() => {
                                setOpenDeclineDialog(true);
                            }}
                        >
                            Cancel
                        </Button>
                        {showApproveButton && (
                            <Button
                                onClick={async () => {
                                    try {
                                        await updateWorkflowStatus({
                                            request_id: id,
                                            action: 'approve',
                                        }).unwrap();
                                        toast.success(
                                            'Requisition approved successfully',
                                        );
                                        // router.back();
                                    } catch {
                                        toast.error(
                                            'Failed to approve requisition',
                                        );
                                    }
                                }}
                            >
                                {isUpdatingStatus ? 'Approving...' : 'Approve'}
                            </Button>
                        )}
                    </div>
                </div>
            </div>

            <RequisitionDeclineDialog
                openDialog={openDeclineDialog}
                setOpenDialog={setOpenDeclineDialog}
            />

            <FacilityRequisitionAddItemDialog
                open={openAddItemDialog}
                onOpenChange={setOpenAddItemDialog}
                defaultValues={{
                    numberOfStations: 1,
                    quantity: 2,
                    serviceDeliveryPoint: 'maternity',
                    currentStockLevel: 3,
                }}
            />
        </main>
    );
}
