import { Button } from '@/components/ui/button';
import { Dialog, DialogTitle, DialogContent } from '@/components/ui/dialog';
import React from 'react';

interface SubmissionContent {
    title?: string;
    titleDescription?: string;
    preHighlightedText?: string;
    highlightedText?: string;
    postHighlightedText?: string;
    buttonText?: string;
}

interface Props {
    open: boolean;
    onClose: () => void;
    onSubmission?: () => void;
    content?: SubmissionContent;
}

const OrderSubmissionModal = ({
    open,
    onClose,
    onSubmission,
    content = {},
}: Props) => {
    const {
        title = 'Confirm Purchase Order Submission',
        titleDescription = 'Kindly confirm the details of the purchase order',
        preHighlightedText = 'This action will submit a Purchase Order for',
        highlightedText = '90 units of Neon Tab 11',
        postHighlightedText = ', as per requisitions that have been formally reviewed and approved.',
        buttonText = 'Proceed',
    } = content;
    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogTitle></DialogTitle>
            <DialogContent className="max-w-2xl" showCloseIcon>
                <div>
                    <h2 className="text-base font-semibold">{title}</h2>
                    <p className="text-xs text-gray-400">{titleDescription}</p>
                </div>

                <p className="mt-4 text-sm text-gray-800">
                    {preHighlightedText}{' '}
                    <span className={`font-semibold text-blue-600`}>
                        {highlightedText}
                    </span>{' '}
                    {postHighlightedText}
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
                        onClick={() => {
                            onClose();
                            if (onSubmission) onSubmission();
                        }}
                    >
                        {buttonText}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default OrderSubmissionModal;
