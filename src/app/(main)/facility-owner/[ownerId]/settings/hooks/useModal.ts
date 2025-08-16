import { useState, useEffect } from 'react';
import { ReadonlyURLSearchParams } from 'next/navigation';

interface UseModalProps {
    formId: string | null;
    pathname: string;
    searchParams: ReadonlyURLSearchParams;
    router: any;
}

export function useModal({
    formId,
    pathname,
    searchParams,
    router,
}: UseModalProps) {
    const [open, setOpen] = useState<boolean>(false);

    useEffect(() => {
        if (formId) {
            setOpen(true);
        }
    }, [formId]);

    const handleClose = () => {
        setOpen(false);
        const params = new URLSearchParams(searchParams.toString());
        params.delete('formId');
        router.replace(`${pathname}?${params.toString()}`);
    };

    return { open, setOpen, handleClose };
}
