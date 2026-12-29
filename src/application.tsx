import React, { useEffect } from 'react';
import { BrowserRouter, Redirect, Route, Switch, useLocation } from 'react-router-dom';
import routes from './config/routes';
import NavBar from './components/navbar';

import './base.css'

const Pages: React.FunctionComponent<{}> = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    // The key restarts the page animation every time the page changes
    return (
        <main className='page' key={pathname}>
            <Switch>
                {routes.map(route => (
                    <Route key={route.path} path={route.path} exact={route.exact}>
                        <route.component name={route.name} {...route.props} />
                    </Route>
                ))}
                <Redirect to='/' />
            </Switch>
        </main>
    );
};

const Application: React.FunctionComponent<{}> = () => (
    <BrowserRouter>
        <NavBar />
        <Pages />
    </BrowserRouter>
);

export default Application;
