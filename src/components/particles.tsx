import React, { useEffect, useRef } from 'react';

interface IParticle {
    x: number;
    y: number;
    size: number;
    speed: number;
    sway: number;
    alpha: number;
}

interface IParticles {
    color?: string;
    amount?: number;
}

// Small squares that float upward, like embers from the gas
const Particles: React.FunctionComponent<IParticles> = ({ color = '46, 230, 122', amount = 46 }) => {
    const canvas = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const node = canvas.current;
        const context = node?.getContext('2d');
        if (!node || !context) return;

        let frame = 0;
        let width = 0;
        let height = 0;
        let onScreen = true;
        let previous = 0;

        const resize = () => {
            const ratio = Math.min(window.devicePixelRatio || 1, 2);
            width = node.clientWidth;
            height = node.clientHeight;
            node.width = width * ratio;
            node.height = height * ratio;
            context.setTransform(ratio, 0, 0, ratio, 0, 0);
        };
        resize();

        const total = Math.round(amount * Math.min(1, Math.max(0.4, width / 1400)));
        const particles: IParticle[] = Array.from({ length: total }, () => ({
            x: Math.random(),
            y: Math.random(),
            size: 2 + Math.random() * 5,
            speed: 0.02 + Math.random() * 0.06,
            sway: Math.random() * Math.PI * 2,
            alpha: 0.25 + Math.random() * 0.6
        }));

        const draw = (time: number) => {
            frame = requestAnimationFrame(draw);
            const seconds = Math.min((time - previous) / 1000, 0.05);
            previous = time;
            if (!onScreen) return;
            context.clearRect(0, 0, width, height);
            if (document.documentElement.dataset.motion === 'off') return;
            particles.forEach(particle => {
                particle.y -= particle.speed * seconds;
                particle.sway += seconds;
                if (particle.y < -0.05) {
                    particle.y = 1.05;
                    particle.x = Math.random();
                }
                const fade = Math.min(1, particle.y * 2.5);
                context.fillStyle = `rgba(${color}, ${Math.max(0, particle.alpha * fade)})`;
                context.fillRect(
                    particle.x * width + Math.sin(particle.sway) * 12,
                    particle.y * height,
                    particle.size,
                    particle.size
                );
            });
        };
        frame = requestAnimationFrame(draw);

        const observer = 'IntersectionObserver' in window
            ? new IntersectionObserver(entries => { onScreen = entries[entries.length - 1].isIntersecting; })
            : null;
        observer?.observe(node);
        window.addEventListener('resize', resize);
        return () => {
            cancelAnimationFrame(frame);
            observer?.disconnect();
            window.removeEventListener('resize', resize);
        };
    }, [amount, color]);

    return <canvas ref={canvas} className='particles' aria-hidden='true' />;
};

export default Particles;
