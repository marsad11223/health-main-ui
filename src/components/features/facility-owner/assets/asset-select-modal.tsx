import { Plus } from 'lucide-react';
import React from 'react';
import ConfigureAsset from './Configure-asset';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { AlertDialogHeader } from '@/components/ui/alert-dialog';
import { Separator } from '@/components/ui/separator';
import { AddFacilityOwnerAssetsForm } from './add-assets-form';

export default function AssetsSelectModal({
    open,
    onOpenChange,
}: {
    open: boolean;
    onOpenChange: (open?: boolean) => void;
}) {
    console.log('AssetsSelectModal open:', open);

    const [openConfigureAsset, setOpenConfigureAsset] = React.useState(false);
    const [openAddAsset, setOpenAddAsset] = React.useState(false);
    const handleAddAsset = () => {
        setOpenConfigureAsset(true);
        onOpenChange(false); // Close the modal when adding an asset
    };
    return (
        <div
            className={`${open ? 'fixed inset-0 z-50 flex items-start justify-end bg-black/10' : 'hidden'}`}
            onClick={() => onOpenChange(false)} // Clicking anywhere outside will close the modal
        >
            <div
                className="mx-auto mt-[22rem] flex flex-col items-center rounded-lg border border-gray-200 bg-white p-2 shadow-xl md:mr-[6.5rem] md:mt-[12rem] md:p-4"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
            >
                <p className="mb-4 text-sm text-gray-700">
                    Choose how you would like to proceed from here
                </p>
                <div className="flex w-full gap-3">
                    <button
                        className="flex w-[50%] flex-col items-center gap-2 rounded-md border border-blue-600 px-4 py-2 text-[10px] font-medium text-blue-600 hover:bg-blue-700 hover:text-white sm:w-52 md:text-sm"
                        onClick={() => {
                            handleAddAsset();
                        }}
                    >
                        <Plus size={30} />
                        <p>Configure Asset Category</p>
                    </button>
                    <button
                        className="flex w-[50%] flex-col items-center gap-2 rounded-md border border-blue-600 px-4 py-2 text-[10px] font-medium text-blue-600 hover:bg-blue-700 hover:text-white sm:w-52 md:text-sm"
                        onClick={() => {
                            setOpenAddAsset(true);
                            onOpenChange(false);
                        }}
                    >
                        <Plus size={30} />
                        <p>Add Asset</p>
                    </button>
                </div>
            </div>

            <ConfigureAsset
                open={openConfigureAsset}
                onOpenChange={(isOpen) => {
                    setOpenConfigureAsset(!!isOpen);
                    if (!isOpen) {
                        onOpenChange(true); // Reopen the main modal if ConfigureAsset is closed
                    }
                }}
            />

            <Dialog open={openAddAsset} onOpenChange={setOpenAddAsset}>
                <DialogContent showCloseIcon className="max-w-2xl">
                    <AlertDialogHeader className="flex flex-row items-center justify-between">
                        <DialogTitle> Configure Asset</DialogTitle>
                    </AlertDialogHeader>
                    <Separator className="my-3" />

                    <AddFacilityOwnerAssetsForm
                        setOpenAddAsset={setOpenAddAsset}
                    />
                </DialogContent>
            </Dialog>
        </div>
    );
}
