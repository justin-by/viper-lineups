import React, { useEffect, useRef } from 'react';
import Reveal from './reveal';
import SlideText from './slidetext';
import useInView from './useinview';
import useScroll from './usescroll';

import './abilityrow.css'

export interface IAbility {
    hotkey: string;
    title: string;
    image: string;
    video: string;
    poster: string;
    desc: string;
}

interface IAbilityRow {
    ability: IAbility;
    number: number;
}

const AbilityRow: React.FunctionComponent<IAbilityRow> = ({ ability, number }) => {
    const row = useRef<HTMLElement>(null);
    const video = useRef<HTMLVideoElement>(null);
    const onScreen = useInView(row, 0.25, false);
    useScroll(row);

    // Only the video being looked at plays, which also means the others don't download early
    useEffect(() => {
        if (!video.current) return;
        if (onScreen) {
            video.current.play()?.catch(() => { /* the browser blocked it, so the poster stays */ });
        } else {
            video.current.pause();
        }
    }, [onScreen]);

    return (
        <article ref={row} className={`ability ${onScreen ? 'is-active' : ''}`}>
            <span className='ability-letter' aria-hidden='true'>{ability.hotkey}</span>

            <Reveal className='ability-media' from='wipe'>
                <div className='ability-frame'>
                    <video
                        ref={video}
                        src={ability.video}
                        poster={ability.poster}
                        preload='none'
                        width='1280'
                        height='720'
                        aria-label={`${ability.title} being used in a match`}
                        loop
                        muted
                        playsInline
                    />
                </div>
            </Reveal>

            <div className='ability-text'>
                <Reveal from={number % 2 ? 'right' : 'left'}>
                    <div className='ability-icon'><img src={ability.image} alt='' /></div>
                </Reveal>
                <h3>
                    <kbd>{ability.hotkey}</kbd>
                    <SlideText text={ability.title} />
                </h3>
                <Reveal delay={150}><p>{ability.desc}</p></Reveal>
                <span className='ability-number' aria-hidden='true'>0{number} / 04</span>
            </div>
        </article>
    );
};

export default AbilityRow;
