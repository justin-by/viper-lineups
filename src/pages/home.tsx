import React from 'react';
import { Link } from 'react-router-dom';
import IPage from '../interfaces/page';
import Reveal from '../components/reveal';
import maps from '../data/maps';

import viperImg from '../images/viper-portrait.webp'
import snakeBite from '../images/first.png'
import poisonCloud from '../images/second.png'
import toxicScreen from '../images/third.png'
import viperPit from '../images/fourth.png'

import './home.css'

const abilities = [
    {
        hotkey: 'C',
        title: 'SNAKE BITE',
        image: snakeBite,
        desc: 'EQUIP a chemical launcher. FIRE to launch a canister that shatters upon hitting the floor, creating a lingering chemical zone that damages and applies Vulnerable.'
    },
    {
        hotkey: 'Q',
        title: 'POISON CLOUD',
        image: poisonCloud,
        desc: 'EQUIP a gas emitter. FIRE to throw the emitter that perpetually remains throughout the round. RE-USE the ability to create a toxic gas cloud at the cost of fuel.'
    },
    {
        hotkey: 'E',
        title: 'TOXIC SCREEN',
        image: toxicScreen,
        desc: 'EQUIP a gas emitter launcher. FIRE to deploy a long line of gas emitters. RE-USE the ability to create a tall wall of toxic gas at the cost of fuel. This ability can be RE-USED more than once.'
    },
    {
        hotkey: 'X',
        title: "VIPER'S PIT",
        image: viperPit,
        desc: 'EQUIP a chemical sprayer. FIRE to spray a chemical cloud in all directions around Viper, creating a large cloud that reduces vision range of players and maximum health of enemies.'
    },
];

const HomePage: React.FunctionComponent<IPage> = () => {
    return (
        <>
            <section className='hero'>
                <div className='hero-background-text' aria-hidden='true'>vALORANT</div>
                <p className='hero-side-title'><span>CONTROLLER</span><span>{'//'}</span><span>SABINE</span></p>

                <div className='hero-content'>
                    <h1 className='hero-title'><span>VIPER</span></h1>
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
                    <div className='gas' aria-hidden='true'><span /><span /><span /></div>
                    <img src={viperImg} alt='Viper' width='847' height='870' />
                </div>
            </section>

            <section className='abilities'>
                <Reveal><h2 className='section-title'>Abilities</h2></Reveal>
                <div className='abilities-grid'>
                    {abilities.map((ability, index) => (
                        <Reveal key={ability.hotkey} delay={index * 90}>
                            <article className='ability'>
                                <div className='ability-image'><img src={ability.image} alt='' /></div>
                                <div className='ability-text'>
                                    <h3><kbd>{ability.hotkey}</kbd>{ability.title}</h3>
                                    <p>{ability.desc}</p>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className='maps' id='maps'>
                <Reveal><h2 className='section-title'>Choose a map</h2></Reveal>
                <div className='maps-grid'>
                    {maps.map((map, index) => (
                        <Reveal key={map.path} delay={(index % 4) * 70}>
                            <Link to={map.path} className='map-card'>
                                <span className='map-card-image' style={{ backgroundImage: `url(${map.mapImage})` }} />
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
