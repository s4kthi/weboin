import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/Avatar';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director, TechStart",
      content: "DigitalAgency transformed our online presence. Our organic traffic increased by 150% in just 6 months, and we're now ranking for all our key terms.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Michael Chen",
      role: "CEO, FashionForward",
      content: "The social media strategy developed by DigitalAgency helped us triple our engagement rate and double our online sales in one quarter.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Emily Rodriguez",
      role: "Founder, GreenLife Foods",
      content: "Their data-driven approach to PPC advertising reduced our cost per acquisition by 60% while increasing our conversion rate. Impressive results!",
      avatar: "https://images.unsplash.com/photo-1558898479-33c0057a5d12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="container mx-auto px-4 py-16 max-w-screen-xl">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Don't just take our word for it - hear from some of our satisfied clients.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <Card className="text-center p-8 md:p-12">
          <CardContent className="p-0">
            <div className="mb-6">
              <Avatar className="w-20 h-20 mx-auto">
                <AvatarImage src={testimonials[currentTestimonial].avatar} alt={testimonials[currentTestimonial].name} />
                <AvatarFallback>{testimonials[currentTestimonial].name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
            </div>
            <CardDescription className="text-lg italic mb-6">
              "{testimonials[currentTestimonial].content}"
            </CardDescription>
            <CardTitle>{testimonials[currentTestimonial].name}</CardTitle>
            <p className="text-muted-foreground">{testimonials[currentTestimonial].role}</p>
          </CardContent>
        </Card>

        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full ${currentTestimonial === index ? 'bg-primary' : 'bg-muted'}`}
              onClick={() => setCurrentTestimonial(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;