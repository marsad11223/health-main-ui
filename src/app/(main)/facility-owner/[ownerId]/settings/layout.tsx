'use client';

import React from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SearchInput } from '@/components/common/search-input';
import { usePathname, useSearchParams, useRouter } from 'next/navigation';
import { routes } from './routes';
import { useModal } from './hooks/useModal';

export default function SettingsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter();
    const formId = searchParams.get('formId');

    const { open, setOpen, handleClose } = useModal({
        formId,
        pathname,
        searchParams,
        router,
    });

    // Determine route configuration dynamically
    const pathSegments = pathname.split('/');
    const lastSegment = pathSegments.at(-1);
    const secondLastSegment = pathSegments.at(-2);

    let endRoute = `/${lastSegment}`;
    if (/^\d+$|new/.test(lastSegment || '') && secondLastSegment) {
        endRoute = `/${secondLastSegment}`;
    }

    const {
        title,
        description,
        buttonTitle,
        Modal,
        search,
        modalTitle: defaultModalTitle,
    } = routes[endRoute] || routes['/settings'];
    const modalTitle = formId ? `Edit ${title}` : defaultModalTitle;

    return (
        <div className="container pt-4 md:pt-10">
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-2xl font-bold">{title}</h1>
                    <p className="font-semibold text-gray-500">{description}</p>
                </div>
                {buttonTitle && (
                    <Button
                        className="hidden md:flex"
                        onClick={() => setOpen(true)}
                    >
                        <Plus strokeWidth={2.5} />
                        <span>{buttonTitle}</span>
                    </Button>
                )}
            </div>

            <div className="mt-4 grid gap-2 md:hidden">
                {search && <SearchInput className="w-full bg-white" />}
                {buttonTitle && (
                    <Button
                        size="sm"
                        className="w-full"
                        onClick={() => setOpen(true)}
                    >
                        <Plus strokeWidth={2.5} />
                        <span>{buttonTitle}</span>
                    </Button>
                )}
            </div>

            {search && (
                <div className="mt-4 flex items-end justify-end">
                    <div className="hidden md:block">
                        <SearchInput className="min-w-96 bg-white" />
                    </div>
                </div>
            )}

            {children}

            {Modal && (
                <Modal
                    open={open}
                    formId={formId || ''}
                    title={modalTitle || ''}
                    onOpenChange={handleClose}
                />
            )}
        </div>
    );
}
