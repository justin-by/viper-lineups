import React, { useRef } from 'react';
import useInView from './useinview';

interface IReveal {
    className?: string;
    delay?: number;
    from?: 'below' | 'left' | 'right' | 'wipe';
}

// Animates its content in the first time it scrolls into view
const Reveal: React.FunctionComponent<IReveal> = ({ className = '', delay = 0, from = 'below', children }) => {
    const element = useRef<HTMLDivElement>(null);
    const visible = useInView(element);

    return (
        <div ref={element} className={`reveal-area ${className}`}>
            <div
                className={`reveal reveal-${from} ${visible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${delay}ms` }}>
                {children}
            </div>
        </div>
    );
};

export default Reveal;
