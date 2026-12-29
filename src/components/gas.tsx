import React, { useEffect, useRef } from 'react';

const VERTEX = `
attribute vec2 corner;
varying vec2 uv;
void main() {
    uv = corner * .5 + .5;
    gl_Position = vec4(corner, 0., 1.);
}`;

// Layers of noise are pushed around by more noise, which makes the smoke curl as it rises
const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform float time;
uniform float aspect;

float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(
        mix(hash(i), hash(i + vec2(1., 0.)), f.x),
        mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x),
        f.y);
}

float smoke(vec2 p) {
    float total = 0.;
    float strength = .5;
    for (int i = 0; i < 5; i++) {
        total += strength * noise(p);
        p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3;
        strength *= .5;
    }
    return total;
}

void main() {
    vec2 p = vec2(uv.x * aspect, uv.y) * 2.6;
    float t = time * .16;

    vec2 curl = vec2(smoke(p + vec2(0., -t)), smoke(p + vec2(5.2, 1.3 - t * .8)));
    vec2 swirl = vec2(
        smoke(p + 2.4 * curl + vec2(1.7, 9.2 - t * 1.3)),
        smoke(p + 2.4 * curl + vec2(8.3, 2.8 - t)));
    float body = smoke(p + 2.2 * swirl + vec2(0., -t * 1.6));

    // Thick around her legs and hand, thinner toward the top, clear at the edges
    float sway = sin(time * .35 + uv.y * 4.) * .04;
    vec2 center = (uv - vec2(.54 + sway, .3)) / vec2(.5, .68);
    float shape = 1. - smoothstep(.15, 1., length(center));
    float sides = smoothstep(0., .16, uv.x) * smoothstep(1., .84, uv.x) * smoothstep(1., .8, uv.y);
    float density = (body - .62 + shape * .5) * sides;

    float alpha = smoothstep(.02, .2, density) * .94;
    float light = clamp(body * 1.9 - .62 + (swirl.x - .5) * 1.6, 0., 1.);

    vec3 color = mix(vec3(.02, .25, .16), vec3(.07, .55, .29), smoothstep(.1, .45, light));
    color = mix(color, vec3(.18, .9, .48), smoothstep(.42, .72, light));
    color = mix(color, vec3(.72, 1., .6), smoothstep(.8, 1.1, light) * .6);

    // A bright rim where the smoke thins out
    color += vec3(.1, .4, .18) * smoothstep(.02, .1, density) * (1. - smoothstep(.1, .24, density));

    gl_FragColor = vec4(color * alpha, alpha);
}`;

const compile = (gl: WebGLRenderingContext, type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
};

// Toxic smoke drawn on the graphics card. The soft glow in the CSS stays behind it,
// so there is still some gas if the browser can't draw this.
const Gas: React.FunctionComponent<{}> = () => {
    const canvas = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const node = canvas.current;
        const gl = node?.getContext('webgl', { alpha: true, antialias: false });
        if (!node || !gl) return;

        const program = gl.createProgram()!;
        gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
        gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
        gl.useProgram(program);

        // One triangle that covers the whole canvas
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const corner = gl.getAttribLocation(program, 'corner');
        gl.enableVertexAttribArray(corner);
        gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
        const time = gl.getUniformLocation(program, 'time');
        const aspect = gl.getUniformLocation(program, 'aspect');

        // Smoke is soft, so a smaller picture looks the same and is much lighter to draw
        const resize = () => {
            const scale = Math.min(1, 520 / Math.max(node.clientWidth, node.clientHeight, 1));
            node.width = Math.max(1, Math.round(node.clientWidth * scale));
            node.height = Math.max(1, Math.round(node.clientHeight * scale));
            gl.viewport(0, 0, node.width, node.height);
            gl.uniform1f(aspect, node.width / node.height);
        };
        resize();

        let frame = 0;
        const draw = (now: number) => {
            gl.uniform1f(time, now / 1000 + 20);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            frame = requestAnimationFrame(draw);
        };
        const start = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(draw);
        };
        start();

        // Stops drawing while the hero is off screen
        const observer = 'IntersectionObserver' in window
            ? new IntersectionObserver(entries => {
                if (entries[entries.length - 1].isIntersecting) start();
                else cancelAnimationFrame(frame);
            })
            : null;
        observer?.observe(node);
        window.addEventListener('resize', resize);

        return () => {
            cancelAnimationFrame(frame);
            observer?.disconnect();
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <div className='gas' aria-hidden='true'>
            <canvas ref={canvas} />
        </div>
    );
};

export default Gas;
