import React from 'react';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Products from '../components/Products';
import Stats from '../components/Stats';
import SuccessStories from '../components/SuccessStories';
import Testimonials from '../components/Testimonials';
import Events from '../components/Events';

const Home = () => {
    return (
        <>
            <Hero />
            <Marquee />
            <Products />
            <Stats />
            <SuccessStories />
            <Testimonials />
            <Events />
        </>
    );
};

export default Home;
