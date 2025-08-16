import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { AddFacilityStep1 } from './add-facility-step1';
import { useState } from 'react';
import {
    AddFacilityStep2FormValues,
    AddFacilityStep2,
} from './add-facility-step2';
import {
    AddFacilityStep3,
    AddFacilityStep3FormValues,
} from './add-facility-step3';
import { UseFormReturn } from 'react-hook-form';

const STEPS = [
    {
        title: 'Step 1',
        description: 'Facility & License Details',
    },
    {
        title: 'Step 2',
        description: 'Additional Facility Details',
    },
    {
        title: 'Step 3',
        description: 'Contact Information & Banks',
    },
];

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onProceed?: () => void;
};

// Main Component
const FacilityDetailsConfirmation = ({
    open,
    onOpenChange,
    onProceed,
}: Props) => {
    const [stepIndex, setStepIndex] = useState(0);
    const [addFacilityStep2Form, setAddFacilityStep2Form] =
        useState<UseFormReturn<AddFacilityStep2FormValues>>();
    const [addFacilityStep3Form, setAddFacilityStep3Form] =
        useState<UseFormReturn<AddFacilityStep3FormValues>>();

    const handleCancel = (): void => {
        if (stepIndex > 0) {
            setStepIndex((prev) => prev - 1);
        } else {
            onOpenChange(false); // Close the dialog if on the first step
        }
    };

    const handleNext = (): void => {
        if (stepIndex === 0) {
            setStepIndex(1);
        } else if (stepIndex === 1) {
            if (addFacilityStep2Form) {
                addFacilityStep2Form.handleSubmit((data) => {
                    console.log('Step 2 Data:', data);
                    setStepIndex(2);
                })();
            }
        } else if (stepIndex === 2) {
            if (addFacilityStep3Form) {
                addFacilityStep3Form.handleSubmit((data) => {
                    console.log('Step 3 Data:', data);
                    // Here you can handle the final submission or proceed
                    onProceed?.();
                })();
            }
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-screen-xl rounded-2xl">
                <DialogHeader>
                    <DialogTitle className="text-xl">
                        Add Health Facility
                    </DialogTitle>
                </DialogHeader>
                <div className="mt-6 grid grid-cols-[300px_1fr] gap-4">
                    <div className="rounded-lg border border-gray-200 bg-white p-6">
                        <ul className="space-y-9">
                            {STEPS.map((step, index) => (
                                <li key={step.title} className="flex gap-4">
                                    <div
                                        className={cn(
                                            'relative flex size-10 items-center justify-center rounded-full',
                                            index <= stepIndex
                                                ? 'bg-primary'
                                                : 'bg-gray-200',
                                        )}
                                    >
                                        <div className="size-3 rounded-full bg-white" />

                                        {index !== 0 && (
                                            <div
                                                className={cn(
                                                    'absolute bottom-full h-9 w-1',
                                                    index <= stepIndex
                                                        ? 'bg-primary'
                                                        : 'bg-gray-200',
                                                )}
                                            />
                                        )}
                                    </div>
                                    <div className="font-semibold">
                                        <p>{step.title}</p>
                                        <p className="text-sm">
                                            {step.description}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        {/* Progress Bar */}
                        <div className="mb-6 space-y-1">
                            <div className="flex items-center justify-between text-sm font-bold">
                                <h6 className="text-black">Form Filled</h6>
                                <span className="text-primary">
                                    {Math.ceil(
                                        (stepIndex / STEPS.length) * 100,
                                    ) + '%'}
                                </span>
                            </div>
                            <div className="relative h-4 rounded-full bg-gray-100">
                                <div
                                    className="absolute left-0 h-full rounded-full bg-primary"
                                    style={{
                                        width:
                                            Math.ceil(
                                                (stepIndex / STEPS.length) *
                                                    100,
                                            ) + '%',
                                    }}
                                ></div>
                            </div>
                        </div>

                        {/* Step 1 - Facility & License Details */}
                        {stepIndex === 0 && <AddFacilityStep1 />}
                        {/* Step 2 - Additional Details */}
                        {stepIndex === 1 && (
                            <AddFacilityStep2
                                getHookForm={setAddFacilityStep2Form}
                            />
                        )}
                        {/* Step 3 - Contact Details */}
                        {stepIndex === 2 && (
                            <AddFacilityStep3
                                getHookForm={setAddFacilityStep3Form}
                            />
                        )}

                        <div className="mb-4 flex justify-between">
                            <Button
                                variant={'outline'}
                                onClick={handleCancel}
                                className="mt-4"
                            >
                                {stepIndex === 0 ? 'Close' : 'Back'}
                            </Button>

                            <Button
                                variant={'default'}
                                onClick={handleNext}
                                className="mt-4"
                            >
                                Next
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default FacilityDetailsConfirmation;
