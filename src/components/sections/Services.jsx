import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card';
import { Search, DollarSign, Users, FileText } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Search Engine Optimization",
      description: "Improve your website's visibility in search results and drive more organic traffic.",
      icon: <Search className="w-10 h-10" />
    },
    {
      title: "Pay-Per-Click Advertising",
      description: "Reach your target audience quickly with strategic paid advertising campaigns.",
      icon: <DollarSign className="w-10 h-10" />
    },
    {
      title: "Social Media Marketing",
      description: "Engage with your audience and build your brand across social platforms.",
      icon: <Users className="w-10 h-10" />
    },
    {
      title: "Content Marketing",
      description: "Tell your brand story and connect with customers through valuable content.",
      icon: <FileText className="w-10 h-10" />
    }
  ];

  return (
    <section id="services" className="container mx-auto px-4 py-16 max-w-screen-xl">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          We offer a comprehensive suite of digital marketing services to help your business grow.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <Card key={index} className="group hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="text-primary mb-4">
                {service.icon}
              </div>
              <CardTitle>{service.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-lg">{service.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Services;