import InviteConfirmation from '@/components/features/auth/Invite-confirmation';
import Loader from '@/components/ui/loader';
import { Suspense } from 'react';

export default function Invite() {
    return (
        <Suspense
            fallback={
                <section className="mx-auto flex h-full items-center justify-center">
                    <div className="min-w-[24rem] rounded-lg bg-white p-6 shadow-md">
                        <Loader visible />
                    </div>
                </section>
            }
        >
            <InviteConfirmation />
        </Suspense>
    );
}
