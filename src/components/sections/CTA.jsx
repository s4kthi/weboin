import React from 'react';
import { Button } from '../ui/Button';

const CTA = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-screen-xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to grow your business?</h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Let's discuss how we can help you achieve your digital marketing goals.
        </p>
        <Button size="lg" className="text-lg px-8 py-4">
          Contact Us Today
        </Button>
      </div>
    </section>
  );
};

export default CTA;