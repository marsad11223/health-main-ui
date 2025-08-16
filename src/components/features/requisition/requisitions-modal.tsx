import { Button } from '@/components/ui/button';
import { Dialog, DialogTitle, DialogContent } from '@/components/ui/dialog';
import { useUpdateWorkflowStatusMutation } from '@/store/api-slices/facility/requisitions/api';
import { useSearchParams } from 'next/navigation';
import React from 'react';

interface Props {
    data: {
        countyName: string;
        totalRequisitions: number;
    };
    open: boolean;
    onClose: any;
    onAction: (actionType: string) => void;
    actionType: 'approve' | 'decline' | null;
}

const RequisitionsModal = ({
    data,
    open,
    onClose,
    onAction,
    actionType,
}: Props) => {
    const [updateStatus, { isLoading: isUpdatingStatus }] =
        useUpdateWorkflowStatusMutation();

    const searchParams = useSearchParams();

    const handleAction = async (actionType: 'approve' | 'decline') => {
        if (isUpdatingStatus) return;
        try {
            await updateStatus({
                action: actionType,
                workflow_state:
                    searchParams.get('filter_workflow_state') || undefined,
            }).unwrap();
            onAction(actionType);
        } catch (error) {
            console.error('Error updating workflow status:', error);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogTitle></DialogTitle>
            <DialogContent className="max-w-2xl" showCloseIcon>
                <div>
                    <h2 className="text-base font-semibold">
                        {actionType === 'approve'
                            ? 'Approve Requisitions'
                            : 'Decline Requisitions'}
                    </h2>
                    <p className="text-xs text-gray-400">
                        {actionType === 'approve'
                            ? 'Approve the selected requisitions.'
                            : 'Completing this action will decline requisitions.'}
                    </p>
                </div>

                <p className="mt-4 text-sm text-gray-800">
                    You are about to {actionType}{' '}
                    {/* <span
                        className={`font-semibold ${actionType === 'approve' ? 'text-blue-600' : 'text-red-600'}`}
                    >
                        {data.totalRequisitions}
                    </span>{' '} */}
                    pending requisition(s) across
                    <span
                        className={`font-semibold ${actionType === 'approve' ? 'text-blue-600' : 'text-red-600'}`}
                    >
                        {' '}
                        {data.countyName || 'Makueni County'}
                    </span>{' '}
                    . This will update the status of {data.totalRequisitions}{' '}
                    requisitions to &apos;
                    {actionType === 'approve' ? 'Approved' : 'Declined'}&apos;.
                </p>

                <div className="mt-8 flex items-center justify-between space-x-2">
                    <Button
                        variant={'outlinePrimary'}
                        size={'lg'}
                        onClick={onClose}
                    >
                        Cancel
                    </Button>
                    <Button
                        size={'lg'}
                        onClick={() =>
                            handleAction(actionType as 'approve' | 'decline')
                        }
                    >
                        Proceed
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default RequisitionsModal;
