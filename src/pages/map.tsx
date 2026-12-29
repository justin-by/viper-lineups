import React, { useEffect, useRef, useState } from 'react';
import ReactPlayer from 'react-player'
import { Link } from 'react-router-dom';
import IPage from '../interfaces/page';
import maps, { IMap } from '../data/maps';
import Particles from '../components/particles';
import Reveal from '../components/reveal';
import SlideText from '../components/slidetext';
import ZoomImage from '../components/zoomimage';
import useScroll from '../components/usescroll';

import './map.css'

interface IMapPage extends IPage {
    map: IMap;
}

// "A SITE FROM SHORT" becomes A and SHORT
const splitTitle = (title: string) => {
    const match = title.match(/^(\w) SITE FROM (.+)$/);
    return match ? { site: match[1], spot: match[2] } : { site: '', spot: title };
};

const MapPage: React.FunctionComponent<IMapPage> = ({ map }) => {
    const [current, setCurrent] = useState(0);
    const list = useRef<HTMLDivElement>(null);
    const content = useRef<HTMLDivElement>(null);
    const nextBanner = useRef<HTMLDivElement>(null);
    useScroll(nextBanner);

    const lineup = map.lineups[current];
    const total = map.lineups.length;
    const nextMap = maps[(maps.indexOf(map) + 1) % maps.length];

    // On small screens the list scrolls sideways, so keep the chosen card in view
    useEffect(() => {
        const card = list.current?.children[current] as HTMLElement | undefined;
        if (list.current && card) {
            list.current.scrollTo?.({ left: card.offsetLeft - list.current.offsetLeft - 16, behavior: 'smooth' });
        }
    }, [current]);

    // The arrows sit under the images, so go back up to the new lineup
    const step = (amount: number) => {
        setCurrent((current + amount + total) % total);
        content.current?.scrollIntoView?.({ block: 'start' });
    };

    return (
        <>
            <div className='lineups'>
                <div className='lineups-header'>
                    <div className='lineups-header-image' style={{ backgroundImage: `url(${map.mapImage})` }} />
                    <Particles amount={30} />
                    <div className='lineups-header-text'>
                        <h1><SlideText text={map.map} delay={350} /></h1>
                        <p>{map.region}</p>
                    </div>
                    <span className='lineups-header-count' aria-hidden='true'>{total} lineups</span>
                </div>

                <div className='lineups-list' ref={list}>
                    {map.lineups.map((option, index) => {
                        const { site, spot } = splitTitle(option.title);
                        return (
                            <button
                                key={option.id}
                                className={`lineup-select ${index === current ? 'is-active' : ''}`}
                                style={{ animationDelay: `${400 + index * 110}ms` }}
                                aria-pressed={index === current}
                                onClick={() => setCurrent(index)}>
                                <span
                                    className='lineup-select-image'
                                    style={{ backgroundImage: `url(https://i.ytimg.com/vi/${option.video}/mqdefault.jpg)` }}
                                />
                                {site && <span className='lineup-select-site'>{site}</span>}
                                <span className='lineup-select-text'>
                                    <span className='lineup-select-title'>
                                        {site && <span className='lineup-select-from'>{site} site from</span>}
                                        {spot}
                                    </span>
                                    <span className='lineup-select-desc'>{option.shortDesc}</span>
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div className='lineup' ref={content}>
                    <div className='lineups-background-text' aria-hidden='true'>{map.map}</div>

                    {/* The key replays the animations when another lineup is chosen */}
                    <div className='lineup-content' key={lineup.id}>
                        <div className='lineup-main'>
                            <p className='lineup-count' aria-hidden='true'>0{current + 1}<span> / 0{total}</span></p>
                            <h2><SlideText text={lineup.title} /></h2>
                            <p className='lineup-desc'>{lineup.desc}</p>
                            <div className='lineup-frame'>
                                <div className='lineup-video'>
                                    <ReactPlayer url={`https://youtu.be/${lineup.video}`} loop controls width='100%' height='100%' />
                                </div>
                            </div>
                        </div>
                        <div className='lineup-steps'>
                            <ZoomImage src={lineup.standImage} label='Stand here' step={1} />
                            <ZoomImage src={lineup.aimImage} label='Aim here' step={2} />
                            <div className='lineup-arrows'>
                                <button onClick={() => step(-1)}>Previous</button>
                                <button onClick={() => step(1)}>Next lineup</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='next-map' ref={nextBanner}>
                <Link to={nextMap.path}>
                    <span className='next-map-image' style={{ backgroundImage: `url(${nextMap.mapImage})` }} />
                    <Reveal from='left'>
                        <span className='next-map-label'>Next map</span>
                        <span className='next-map-name'>{nextMap.map}</span>
                    </Reveal>
                </Link>
            </div>
        </>
    );
};

export default MapPage;
