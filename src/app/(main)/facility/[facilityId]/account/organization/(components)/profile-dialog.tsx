import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { ProfileForm } from './profile-form';

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    defaultData?: any;
};

export function ProfileDialog({ open, onOpenChange }: Props) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Profile Form</DialogTitle>
                    <DialogDescription>
                        Edit your personal information
                    </DialogDescription>
                    <ProfileForm onCancel={() => onOpenChange(false)} />
                </DialogHeader>
            </DialogContent>
        </Dialog>
    );
}
