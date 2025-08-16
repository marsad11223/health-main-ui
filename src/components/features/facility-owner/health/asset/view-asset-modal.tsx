import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { SubmitHandler } from 'react-hook-form';
import { Asset } from './asset-schemas';
import { AssetForm } from './asset-form';
import { DialogDescription } from '@radix-ui/react-dialog';
import { Separator } from '@/components/ui/separator';
import { Trash } from 'lucide-react';
import ConfirmDiaLog from '@/components/common/confirm-dialog';
import { useState } from 'react';

export function ViewAssetModal({
    asset,
    open,
    onOpenChange,
    handler,
}: {
    asset?: Asset;
    open: boolean;
    onOpenChange?: (open: boolean) => void;
    handler: SubmitHandler<Partial<Asset>>;
}) {
    const [showConfirmDelete, setShowConfirmDelete] = useState(false);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-svh max-w-2xl">
                <DialogHeader>
                    <div className="mx-2 mt-2 flex items-center justify-between">
                        <DialogTitle className="mb-3">View Asset</DialogTitle>

                        {asset && (
                            <button onClick={() => setShowConfirmDelete(true)}>
                                <Trash className="text-[#D93025]" size={20} />
                            </button>
                        )}
                    </div>

                    <DialogDescription className="hidden">
                        View or edit asset details
                    </DialogDescription>
                </DialogHeader>
                <Separator className="mb-4" />
                <AssetForm asset={asset} onOpenChange={onOpenChange} />
            </DialogContent>

            <ConfirmDiaLog
                open={showConfirmDelete}
                onOpenChange={setShowConfirmDelete}
                title="Delete Asset"
                description="Are you sure you want to delete this asset?"
                confirmButtonProps={{
                    children: <>Delete</>,
                    onClick: () => {
                        handler({ id: asset?.id });
                        setShowConfirmDelete(false);
                    },
                    variant: 'destructive' as any,
                }}
            />
        </Dialog>
    );
}
