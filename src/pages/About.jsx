import React from 'react';
import AgencyIntro from '../components/sections/AgencyIntro';
import Team from '../components/sections/Team';
import Stats from '../components/sections/Stats';
import CTA from '../components/sections/CTA';

const About = () => {
  return (
    <main className="container mx-auto px-4 py-12 max-w-screen-xl">
      <AgencyIntro />
      <Team />
      <Stats />
      <CTA />
    </main>
  );
};

export default About; // Change this to default export