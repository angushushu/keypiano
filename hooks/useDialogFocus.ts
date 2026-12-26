import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE = 'button:not([disabled]), a[href], select:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Moves focus into an open dialog, keeps Tab inside it and closes it on Escape.
 * Give the dialog `tabIndex={-1}`, so a click on its text keeps focus inside.
 */
export function useDialogFocus(isOpen: boolean, dialogRef: RefObject<HTMLElement>, initialRef: RefObject<HTMLElement>, onClose: () => void) {
    // A new callback must not count as opening the dialog again and move focus.
    const onCloseRef = useRef(onClose);
    useEffect(() => { onCloseRef.current = onClose; }, [onClose]);
    useEffect(() => {
        if (!isOpen) return;
        initialRef.current?.focus();
        const handleKeyDown = (event: KeyboardEvent) => {
            // The window listener would play the key on the piano behind the dialog.
            event.stopPropagation();
            if (event.key === 'Escape') {
                event.preventDefault();
                onCloseRef.current();
                return;
            }
            if (event.key !== 'Tab' || !dialogRef.current) return;
            const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
            const edge = event.shiftKey ? focusable[0] : focusable[focusable.length - 1];
            const target = event.shiftKey ? focusable[focusable.length - 1] : focusable[0];
            const focused = document.activeElement;
            const isOnControl = focused !== dialogRef.current && dialogRef.current.contains(focused);
            if (isOnControl && focused !== edge) return;
            event.preventDefault();
            target?.focus();
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, dialogRef, initialRef]);
}
