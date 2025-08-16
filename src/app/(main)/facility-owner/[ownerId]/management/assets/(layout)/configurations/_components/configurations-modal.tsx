'use client';

import { useSearchParams } from 'next/navigation';
import AssetCategoryModalContent from './AssetCategoryModalContent';
import RequisitionTypeModalContent from './RequisitionTypeModalContent';

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    isLoading?: boolean;
    mode: 'add' | 'edit' | 'view';
};

export default function ConfigurationsModal({
    open,
    onOpenChange,
    isLoading = false,
    mode,
}: Props) {
    const searchParams = useSearchParams();
    const tab = searchParams.get('tab');

    return (
        <div>
            {tab === 'requisition-types' ? (
                <RequisitionTypeModalContent
                    open={open}
                    onOpenChange={onOpenChange}
                    isLoading={isLoading}
                    mode={mode ?? 'add'}
                />
            ) : (
                <AssetCategoryModalContent
                    open={open}
                    onOpenChange={onOpenChange}
                    isLoading={isLoading}
                    mode={mode}
                />
            )}
        </div>
    );
}
