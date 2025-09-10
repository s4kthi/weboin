import React from 'react';
import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import Portfolio from '../components/sections/Portfolio';
import Testimonials from '../components/sections/Testimonials';

const Home = () => {
  return (
    <main>
      <Hero />
      <Services />
      <Portfolio />
      <Testimonials />
    </main>
  );
};

export default Home; // Change this to default export