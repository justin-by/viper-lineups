import IRoute from '../interfaces/route';
import maps from '../data/maps';
import AboutPage from '../pages/about';
import HomePage from '../pages/home';
import MapPage from '../pages/map';

const routes: IRoute[] = [
    {
        path: '/',
        name: 'Home Page',
        component: HomePage,
        exact: true
    },
    {
        path: '/about',
        name: 'About Page',
        component: AboutPage,
        exact: true
    },
    ...maps.map(map => ({
        path: map.path,
        name: `${map.map} Page`,
        component: MapPage,
        exact: true,
        props: { map }
    })),
];

export default routes;
