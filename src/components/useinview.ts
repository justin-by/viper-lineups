import { RefObject, useEffect, useState } from 'react';

// Tells whether an element is on screen. With "once" it stays true after the first time.
const useInView = (element: RefObject<HTMLElement>, threshold = 0.2, once = true) => {
    const supported = 'IntersectionObserver' in window;
    const [inView, setInView] = useState(!supported);

    useEffect(() => {
        if (!supported || !element.current || (once && inView)) return;
        const observer = new IntersectionObserver(entries => {
            const visible = entries[entries.length - 1].isIntersecting;
            if (visible || !once) setInView(visible);
        }, { threshold });
        observer.observe(element.current);
        return () => observer.disconnect();
    }, [element, threshold, once, inView, supported]);

    return inView;
};

export default useInView;
