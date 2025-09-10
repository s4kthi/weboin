import React from 'react';
import { Button } from '../ui/Button';

const Hero = () => {
  return (
    <section className="container mx-auto px-4 py-16 md:py-24 lg:py-32 max-w-screen-xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Elevate Your <span className="text-primary">Digital Presence</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-lg">
            We help brands grow with data-driven digital marketing strategies that deliver measurable results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="text-lg px-8 py-4">
              Get Started
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4">
              Learn More
            </Button>
          </div>
        </div>
        <div className="order-first lg:order-last">
          <div className="bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-2xl h-80 md:h-96 w-full flex items-center justify-center p-8">
            <svg className="w-full h-full" viewBox="0 0 500 400" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 200C100 200 150 100 250 150C350 200 400 150 400 150V300H100V200Z" fill="url(#paint0_linear)" fillOpacity="0.3"/>
              <circle cx="250" cy="150" r="50" fill="url(#paint1_linear)" fillOpacity="0.5"/>
              <circle cx="150" cy="200" r="30" fill="url(#paint2_linear)" fillOpacity="0.5"/>
              <circle cx="350" cy="200" r="30" fill="url(#paint3_linear)" fillOpacity="0.5"/>
              <rect x="150" y="250" width="200" height="20" rx="10" fill="url(#paint4_linear)" fillOpacity="0.5"/>
              <rect x="180" y="280" width="140" height="15" rx="7.5" fill="url(#paint5_linear)" fillOpacity="0.5"/>
              <defs>
                <linearGradient id="paint0_linear" x1="100" y1="150" x2="400" y2="300" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#3B82F6"/>
                  <stop offset="1" stopColor="#6366F1"/>
                </linearGradient>
                <linearGradient id="paint1_linear" x1="200" y1="100" x2="300" y2="200" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#3B82F6"/>
                  <stop offset="1" stopColor="#6366F1"/>
                </linearGradient>
                <linearGradient id="paint2_linear" x1="120" y1="170" x2="180" y2="230" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#3B82F6"/>
                  <stop offset="1" stopColor="#6366F1"/>
                </linearGradient>
                <linearGradient id="paint3_linear" x1="320" y1="170" x2="380" y2="230" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#3B82F6"/>
                  <stop offset="1" stopColor="#6366F1"/>
                </linearGradient>
                <linearGradient id="paint4_linear" x1="150" y1="260" x2="350" y2="260" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#3B82F6"/>
                  <stop offset="1" stopColor="#6366F1"/>
                </linearGradient>
                <linearGradient id="paint5_linear" x1="180" y1="287.5" x2="320" y2="287.5" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#3B82F6"/>
                  <stop offset="1" stopColor="#6366F1"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;