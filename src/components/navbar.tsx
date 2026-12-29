import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import maps from '../data/maps';
import logo from '../images/logo.png';

import './navbar.css'

const NavBar: React.FunctionComponent<{}> = () => {
    const { pathname } = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const [mapsOpen, setMapsOpen] = useState(false);

    // Close everything after moving to another page
    useEffect(() => {
        setMenuOpen(false);
        setMapsOpen(false);
    }, [pathname]);

    useEffect(() => {
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setMenuOpen(false);
                setMapsOpen(false);
            }
        };
        window.addEventListener('keydown', closeOnEscape);
        return () => window.removeEventListener('keydown', closeOnEscape);
    }, []);

    const onMapPage = maps.some(map => map.path === pathname);

    return (
        <header className='navbar'>
            <NavLink to='/' exact className='nav-logo' aria-label='Viper Lineups home'>
                <img src={logo} alt='' />
            </NavLink>

            <button
                className={`nav-toggle ${menuOpen ? 'is-open' : ''}`}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}>
                <span /><span /><span />
            </button>

            <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
                <div className='nav-maps' onMouseLeave={() => setMapsOpen(false)}>
                    <button
                        className={`nav-link ${onMapPage ? 'is-active' : ''}`}
                        aria-expanded={mapsOpen}
                        onMouseEnter={() => setMapsOpen(true)}
                        onClick={() => setMapsOpen(true)}>
                        Maps
                    </button>
                    <ul className={`nav-maps-list ${mapsOpen ? 'is-open' : ''}`}>
                        {maps.map((map, index) => (
                            <li key={map.path} style={{ '--order': index } as React.CSSProperties}>
                                <NavLink to={map.path} activeClassName='is-active'>{map.map}</NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
                <NavLink to='/about' className='nav-link' activeClassName='is-active'>About</NavLink>
            </nav>
        </header>
    );
};

export default NavBar;
