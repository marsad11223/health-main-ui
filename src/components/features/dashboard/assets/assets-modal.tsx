import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import AssetsForm from './assets-form';

export function AssetsModal({
    title,
    open,
    formId,
    onOpenChange,
}: {
    title: string;
    open: boolean;
    formId?: string;
    onOpenChange: (open: boolean) => void;
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                showCloseIcon={false}
                className="max-h-svh max-w-2xl"
            >
                <DialogHeader className="flex flex-row items-start justify-between">
                    <DialogTitle className="mb-3">{title}</DialogTitle>
                </DialogHeader>
                <AssetsForm
                    className="space-y-4"
                    formId={formId}
                    formAction={onOpenChange}
                />
            </DialogContent>
        </Dialog>
    );
}
