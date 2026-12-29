import React, { useRef } from 'react';
import useInView from './useinview';

interface ISlideText {
    text: string;
    className?: string;
    delay?: number;
}

// Slides each letter up into place, and plays again whenever it comes back on screen
const SlideText: React.FunctionComponent<ISlideText> = ({ text, className = '', delay = 0 }) => {
    const element = useRef<HTMLSpanElement>(null);
    const visible = useInView(element, 0.4, false);

    return (
        <span ref={element} className={`slide-text ${visible ? 'is-visible' : ''} ${className}`}>
            <span className='visually-hidden'>{text}</span>
            <span aria-hidden='true'>
                {text.split(' ').map((word, wordIndex, words) => {
                    const start = words.slice(0, wordIndex).join(' ').length;
                    return (
                        <React.Fragment key={wordIndex}>
                            {wordIndex > 0 && ' '}
                            <span className='slide-word'>
                                {word.split('').map((letter, index) => (
                                    <span
                                        key={index}
                                        className='slide-letter'
                                        style={{ transitionDelay: `${delay + (start + index) * 45}ms` }}>
                                        {letter}
                                    </span>
                                ))}
                            </span>
                        </React.Fragment>
                    );
                })}
            </span>
        </span>
    );
};

export default SlideText;
