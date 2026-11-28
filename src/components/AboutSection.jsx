import React from 'react';
import { AnimatedText } from './AnimatedText';

export const AboutSection = () => {
  return (
    <section id="about" className="min-h-screen bg-dark w-full px-5 sm:px-8 md:px-10 py-24 md:py-32 flex flex-col justify-center items-center relative z-20">
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center">
        
        <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-24"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
          About Me
        </h2>

        <AnimatedText 
          text="I bridge the critical gap between machine learning models and robust full-stack integration. With a deep focus on building scalable NLP pipelines, data extraction workflows, and resilient backend architectures, I engineer AI systems that are designed for production, not just prototypes."
          className="text-white font-medium text-center leading-relaxed max-w-[800px]"
          style={{ fontSize: 'clamp(1rem, 2.5vw, 1.8rem)' }}
        />

      </div>
    </section>
  );
};
