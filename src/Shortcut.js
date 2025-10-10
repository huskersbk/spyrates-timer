import { useCallback, useRef } from 'react';

export default function Shortcut({ shortcutRef }) {
    const buttonRef = useRef(null);
    
    const showDialog = useCallback((event) => {
        const dialog = document.querySelector("dialog");
        const startDialog = `Your Shortcut Key is: "${shortcutRef.current}"\nPress a key to change it.`;
        dialog.textContent = startDialog;
        dialog.showModal();
        window.addEventListener('keydown', (e) => {
            event.preventDefault()
            shortcutRef.current = e.key;
            const doneDialog = `Your shortcut key is set to: "${shortcutRef.current}"`;
            dialog.textContent = doneDialog;
            setTimeout( () => dialog.close(), 2500 );
            buttonRef.current.blur();
        }
        , { once: true } );
        return(() => {
            window.removeEventListener('keydown', showDialog);
        });
    }, [shortcutRef]);

    return (
        <>
            <button
                className="shortKey"
                onClick={showDialog}
                title="Click to set shortcut"
                ref={buttonRef}
            />
            <dialog className="shortcutDialog">
                {`Your Shortcut Key is: "${shortcutRef.current}"\nPress a key to change it.`}
            </dialog>
        </>
    );
}
