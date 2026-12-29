import React from 'react';
import IPage from '../interfaces/page';

import './about.css'

const AboutPage: React.FunctionComponent<IPage> = () => {
    return (
        <div className='about'>
            <div className='about-container'>
                <section>
                    <h1>Message</h1>
                    <p>Thank you for visiting my web page!</p>
                    <p>
                        I've had an amazing time developing this website and I'm happy to be able to share it.
                        I personally play a lot of Valorant and have always wanted to include Valorant in one of my projects.
                        At the moment this website only features Viper's post plants for default spots but I plan on adding
                        additional lineups in the future.
                    </p>
                </section>

                <section>
                    <h2>Credits</h2>
                    <p>
                        Design inspired by <a href='https://brandonjoe.com/' target='_blank' rel='noopener noreferrer'>Brandon Joe</a> and <a href='https://playvalorant.com/en-us/' target='_blank' rel='noopener noreferrer'>Valorant's official website</a>
                    </p>
                    <p>
                        Images used from <a href='https://dribbble.com/UnEpicKid' target='_blank' rel='noopener noreferrer'>Dmitry Kiiashko</a> and <a href='https://valorant.fandom.com/wiki/VALORANT_Wiki' target='_blank' rel='noopener noreferrer'>Valorant's Wiki page</a>
                    </p>
                </section>
            </div>
        </div>
    );
};

export default AboutPage;
