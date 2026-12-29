import React, { useEffect, useRef, useState } from 'react';

interface IReveal {
    className?: string;
    delay?: number;
}

// Fades its content in the first time it scrolls into view
const Reveal: React.FunctionComponent<IReveal> = ({ className = '', delay = 0, children }) => {
    const element = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(!('IntersectionObserver' in window));

    useEffect(() => {
        if (visible || !element.current) return;
        const observer = new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting)) setVisible(true);
        }, { threshold: 0.15 });
        observer.observe(element.current);
        return () => observer.disconnect();
    }, [visible]);

    return (
        <div
            ref={element}
            className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
            style={{ transitionDelay: `${delay}ms` }}>
            {children}
        </div>
    );
};

export default Reveal;
