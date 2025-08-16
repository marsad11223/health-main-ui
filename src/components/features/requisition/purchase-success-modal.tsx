//import { Button } from '@/components/ui/button';
import { Dialog, DialogTitle, DialogContent } from '@/components/ui/dialog';
import React from 'react';
import Image from 'next/image';
interface Props {
    open: boolean;
    onClose: () => void;
    title?: string;
    description?: string;
}

const PurchaseSuccessModal = ({ open, onClose, title, description }: Props) => {
    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogTitle />
            <DialogContent className="max-w-2xl" showCloseIcon>
                <div className="mx-auto mt-10 flex h-full w-full flex-col items-center justify-center">
                    <div className="mt-3 flex h-full w-full max-w-2xl flex-col items-center justify-center rounded-lg bg-white px-12 py-6">
                        <Image
                            src="/auth/login/registration-complate.svg"
                            alt={'login image'}
                            className="mb-3 rounded-lg object-cover object-center"
                            width={70}
                            height={60}
                        />
                        <span className="text-center text-lg font-semibold text-[#333333]">
                            {title || 'Purchase Order Submitted'}
                        </span>

                        <p className="mt-2 text-center text-sm font-normal leading-7 text-[#475467]">
                            {description ||
                                ' Purchase order #PUR-ORD-13342 has been successfully submitted'}
                        </p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default PurchaseSuccessModal;
