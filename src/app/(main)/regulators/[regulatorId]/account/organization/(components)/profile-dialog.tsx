import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import OrganizationForm from './profile-form';
import { OrganizationProfile } from '@/lib/constants/schema';

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    defaultData?: OrganizationProfile;
};

export function ProfileDialog({ defaultData, open, onOpenChange }: Props) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent showCloseIcon className="max-w-4xl">
                <DialogTitle>Organization Profile</DialogTitle>
                <DialogHeader>
                    <OrganizationForm
                        defaultData={defaultData}
                        onCancel={() => onOpenChange(false)}
                    />
                </DialogHeader>
            </DialogContent>
        </Dialog>
    );
}
