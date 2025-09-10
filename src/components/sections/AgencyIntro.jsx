import React from 'react';

const AgencyIntro = () => {
  return (
    <section className="py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">About DigitalAgency</h2>
          <div className="space-y-6 text-muted-foreground text-lg">
            <p>
              Founded in 2015, DigitalAgency has been at the forefront of digital marketing innovation, 
              helping businesses of all sizes navigate the complex digital landscape.
            </p>
            <p>
              Our mission is to deliver data-driven marketing solutions that drive growth, enhance brand visibility, 
              and create meaningful connections between businesses and their audiences.
            </p>
            <p>
              We believe in transparency, results, and building long-term partnerships with our clients. 
              Your success is our success.
            </p>
          </div>
        </div>
        <div>
          <div className="bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-2xl h-80 w-full flex items-center justify-center p-8">
            <svg className="w-full h-full" viewBox="0 0 500 400" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="100" y="100" width="300" height="200" rx="20" fill="url(#paint0_linear)" fillOpacity="0.3"/>
              <circle cx="250" cy="150" r="50" fill="url(#paint1_linear)" fillOpacity="0.5"/>
              <path d="M200 250H300" stroke="url(#paint2_linear)" strokeWidth="10" strokeLinecap="round"/>
              <defs>
                <linearGradient id="paint0_linear" x1="100" y1="100" x2="400" y2="300" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#3B82F6"/>
                  <stop offset="1" stopColor="#6366F1"/>
                </linearGradient>
                <linearGradient id="paint1_linear" x1="200" y1="100" x2="300" y2="200" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#3B82F6"/>
                  <stop offset="1" stopColor="#6366F1"/>
                </linearGradient>
                <linearGradient id="paint2_linear" x1="200" y1="250" x2="300" y2="250" gradientUnits="userSpaceOnUse">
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

export default AgencyIntro;