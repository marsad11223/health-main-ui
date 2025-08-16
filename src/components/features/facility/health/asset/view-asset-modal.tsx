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

export function ViewAssetModal({
    asset,
    open,
    title,
    onOpenChange,
    handler,
    deleteAssets,
}: {
    title: string;
    asset?: Asset;
    open: boolean;
    onOpenChange?: (open: boolean) => void;
    handler: SubmitHandler<Partial<Asset>>;
    deleteAssets?: (asset: Asset) => void;
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseIcon className="max-h-svh max-w-2xl">
                <DialogHeader className="mx-2 mt-2">
                    <div className="flex items-center justify-between">
                        <DialogTitle className="mb-3">
                            {title || 'View Asset'}
                        </DialogTitle>

                        {asset && (
                            <button
                                onClick={() =>
                                    deleteAssets && deleteAssets(asset)
                                }
                            >
                                <Trash className="text-[#D93025]" size={20} />
                            </button>
                        )}
                    </div>
                </DialogHeader>
                <DialogDescription className="hidden">
                    View or edit asset details
                </DialogDescription>
                <Separator className="mb-4" />
                <AssetForm
                    asset={asset}
                    handler={handler}
                    onOpenChange={onOpenChange}
                />
            </DialogContent>
        </Dialog>
    );
}
