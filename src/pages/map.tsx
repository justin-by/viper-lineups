import React, { useEffect, useRef, useState } from 'react';
import ReactPlayer from 'react-player'
import IPage from '../interfaces/page';
import { IMap } from '../data/maps';
import ZoomImage from '../components/zoomimage';

import './map.css'

interface IMapPage extends IPage {
    map: IMap;
}

const MapPage: React.FunctionComponent<IMapPage> = ({ map }) => {
    const [current, setCurrent] = useState(0);
    const list = useRef<HTMLDivElement>(null);
    const lineup = map.lineups[current];

    // On small screens the list scrolls sideways, so keep the chosen card in view
    useEffect(() => {
        const card = list.current?.children[current] as HTMLElement | undefined;
        if (list.current && card) {
            list.current.scrollTo?.({ left: card.offsetLeft - list.current.offsetLeft - 16, behavior: 'smooth' });
        }
    }, [current]);

    return (
        <div className='lineups'>
            <div className='lineups-header'>
                <div className='lineups-header-image' style={{ backgroundImage: `url(${map.mapImage})` }} />
                <div className='lineups-header-text'>
                    <h1>{map.map}</h1>
                    <p>{map.region}</p>
                </div>
            </div>

            <div className='lineups-list' ref={list}>
                {map.lineups.map((option, index) => (
                    <button
                        key={option.id}
                        className={`lineup-select ${index === current ? 'is-active' : ''}`}
                        style={{ animationDelay: `${200 + index * 80}ms` }}
                        aria-pressed={index === current}
                        onClick={() => setCurrent(index)}>
                        <span className='lineup-select-title'>{option.title}</span>
                        <span className='lineup-select-desc'>{option.shortDesc}</span>
                    </button>
                ))}
            </div>

            <div className='lineup'>
                <div className='lineups-background-text' aria-hidden='true'>{map.map}</div>

                {/* The key replays the animation when another lineup is chosen */}
                <div className='lineup-content' key={lineup.id}>
                    <div className='lineup-main'>
                        <h2>{lineup.title}</h2>
                        <p className='lineup-desc'>{lineup.desc}</p>
                        <div className='lineup-video'>
                            <ReactPlayer url={`https://youtu.be/${lineup.video}`} loop controls width='100%' height='100%' />
                        </div>
                    </div>
                    <div className='lineup-steps'>
                        <ZoomImage src={lineup.standImage} label='Stand here' step={1} />
                        <ZoomImage src={lineup.aimImage} label='Aim here' step={2} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MapPage;
