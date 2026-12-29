import React, { useEffect, useRef, useState } from 'react';

import './zoomimage.css'

interface IZoomImage {
    src: string;
    label: string;
    step: number;
}

// A reference image that opens full screen, since the details are small
const ZoomImage: React.FunctionComponent<IZoomImage> = ({ src, label, step }) => {
    const [open, setOpen] = useState(false);
    const openButton = useRef<HTMLButtonElement>(null);
    const closeButton = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open) return;
        const opener = openButton.current;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpen(false);
            // The close button is the only control, so keep focus on it
            if (event.key === 'Tab') event.preventDefault();
        };
        closeButton.current?.focus();
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKeyDown);
            opener?.focus();
        };
    }, [open]);

    return (
        <figure className='step'>
            <button ref={openButton} className='step-image' onClick={() => setOpen(true)} aria-label={`Enlarge image: ${label}`}>
                <img src={src} alt={label} loading='lazy' />
            </button>
            <figcaption><span>{step}</span>{label}</figcaption>
            {open && (
                <div className='zoom' role='dialog' aria-modal='true' aria-label={label} onClick={() => setOpen(false)}>
                    <img src={src} alt={label} />
                    <button ref={closeButton} className='zoom-close' aria-label='Close'>&times;</button>
                </div>
            )}
        </figure>
    );
};

export default ZoomImage;
