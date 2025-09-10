import React from 'react';

const Stats = () => {
  const stats = [
    { value: '50+', label: 'Happy Clients' },
    { value: '200+', label: 'Projects Completed' },
    { value: '8+', label: 'Years Experience' },
    { value: '15+', label: 'Team Members' }
  ];

  return (
    <section className="py-16 bg-muted/50 rounded-lg">
      <div className="container mx-auto px-4 max-w-screen-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-lg text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;