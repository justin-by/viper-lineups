import { RefObject, useEffect } from 'react';

// Sets --scroll on an element as it moves through the screen:
// -1 when it is just below, 0 when it is centered and 1 when it has gone past the top.
// The CSS uses it to move things at different speeds.
const useScroll = (element: RefObject<HTMLElement>) => {
    useEffect(() => {
        let frame = 0;

        const update = () => {
            frame = 0;
            const node = element.current;
            if (!node) return;
            const box = node.getBoundingClientRect();
            const range = (window.innerHeight + box.height) / 2;
            const progress = (window.innerHeight / 2 - (box.top + box.height / 2)) / range;
            node.style.setProperty('--scroll', Math.max(-1, Math.min(1, progress)).toFixed(4));
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [element]);
};

export default useScroll;
