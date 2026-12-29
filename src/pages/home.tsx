import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import IPage from '../interfaces/page';
import AbilityRow, { IAbility } from '../components/abilityrow';
import Particles from '../components/particles';
import Reveal from '../components/reveal';
import SlideText from '../components/slidetext';
import useScroll from '../components/usescroll';
import maps from '../data/maps';

import viperImg from '../images/viper-portrait.webp'
import snakeBite from '../images/first.png'
import poisonCloud from '../images/second.png'
import toxicScreen from '../images/third.png'
import viperPit from '../images/fourth.png'

import snakeBiteVideo from '../videos/snake-bite.mp4'
import poisonCloudVideo from '../videos/poison-cloud.mp4'
import toxicScreenVideo from '../videos/toxic-screen.mp4'
import viperPitVideo from '../videos/vipers-pit.mp4'
import snakeBitePoster from '../videos/snake-bite.webp'
import poisonCloudPoster from '../videos/poison-cloud.webp'
import toxicScreenPoster from '../videos/toxic-screen.webp'
import viperPitPoster from '../videos/vipers-pit.webp'

import './home.css'

const abilities: IAbility[] = [
    {
        hotkey: 'C',
        title: 'SNAKE BITE',
        image: snakeBite,
        video: snakeBiteVideo,
        poster: snakeBitePoster,
        desc: 'EQUIP a chemical launcher. FIRE to launch a canister that shatters upon hitting the floor, creating a lingering chemical zone that damages and applies Vulnerable.'
    },
    {
        hotkey: 'Q',
        title: 'POISON CLOUD',
        image: poisonCloud,
        video: poisonCloudVideo,
        poster: poisonCloudPoster,
        desc: 'EQUIP a gas emitter. FIRE to throw the emitter that perpetually remains throughout the round. RE-USE the ability to create a toxic gas cloud at the cost of fuel.'
    },
    {
        hotkey: 'E',
        title: 'TOXIC SCREEN',
        image: toxicScreen,
        video: toxicScreenVideo,
        poster: toxicScreenPoster,
        desc: 'EQUIP a gas emitter launcher. FIRE to deploy a long line of gas emitters. RE-USE the ability to create a tall wall of toxic gas at the cost of fuel. This ability can be RE-USED more than once.'
    },
    {
        hotkey: 'X',
        title: "VIPER'S PIT",
        image: viperPit,
        video: viperPitVideo,
        poster: viperPitPoster,
        desc: 'EQUIP a chemical sprayer. FIRE to spray a chemical cloud in all directions around Viper, creating a large cloud that reduces vision range of players and maximum health of enemies.'
    },
];

const HomePage: React.FunctionComponent<IPage> = () => {
    const hero = useRef<HTMLElement>(null);
    const banner = useRef<HTMLDivElement>(null);
    useScroll(hero);
    useScroll(banner);

    return (
        <>
            <section className='hero' ref={hero}>
                <div className='hero-background-text' aria-hidden='true'>vALORANT</div>
                <Particles />

                <p className='hero-side-title'>
                    <span>CONTROLLER</span><span>{'//'}</span><span>SABINE</span>
                </p>

                <div className='hero-content'>
                    <h1 className='hero-title'><SlideText text='VIPER' delay={350} /></h1>
                    <div className='hero-card'>
                        <p>
                            Viper is a brilliant scientist coming from the United States.
                            She earned a doctorate in chemistry and used her knowledge to heal others when she was younger.
                            She is the second member of the VALORANT Protocol, joining along with Brimstone.
                        </p>
                        <video src='https://i.imgur.com/LbscBPk.mp4' loop autoPlay muted playsInline />
                    </div>
                    <a className='hero-button' href='#maps'><span>View lineups</span></a>
                </div>

                <div className='hero-portrait'>
                    <div className='hero-outline' aria-hidden='true'><span>VIPER</span><span>VIPER</span></div>
                    <div className='gas' aria-hidden='true'><span /><span /><span /></div>
                    <img src={viperImg} alt='Viper' width='1694' height='1740' />
                </div>
            </section>

            <div className='banner' ref={banner} aria-hidden='true'>
                <p>POST PLANT {'//'} LINEUPS {'//'} POST PLANT {'//'} LINEUPS {'//'} POST PLANT</p>
                <p>SNAKE BITE {'//'} POISON CLOUD {'//'} TOXIC SCREEN {'//'} VIPER'S PIT</p>
            </div>

            <section className='abilities'>
                <h2 className='section-title'><SlideText text='SPECIAL ABILITIES' /></h2>
                {abilities.map((ability, index) => (
                    <AbilityRow key={ability.hotkey} ability={ability} number={index + 1} />
                ))}
            </section>

            <section className='maps' id='maps'>
                <h2 className='section-title'><SlideText text='CHOOSE A MAP' /></h2>
                <div className='maps-grid'>
                    {maps.map((map, index) => (
                        <Reveal key={map.path} delay={(index % 4) * 110} from='wipe'>
                            <Link to={map.path} className='map-card'>
                                <span className='map-card-image' style={{ backgroundImage: `url(${map.mapImage})` }} />
                                <span className='map-card-number'>0{index + 1}</span>
                                <span className='map-card-text'>
                                    <span className='map-card-name'>{map.map}</span>
                                    <span className='map-card-region'>{map.region}</span>
                                    <span className='map-card-count'>{map.lineups.length} lineups</span>
                                </span>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </section>
        </>
    );
};

export default HomePage;
