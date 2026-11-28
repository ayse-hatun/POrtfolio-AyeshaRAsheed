import React from 'react';
import { motion } from 'framer-motion';

export const ContactSection = () => {
  return (
    <section id="contact" className="bg-dark w-full px-5 sm:px-8 md:px-10 py-24 sm:py-32 flex flex-col justify-center items-center relative z-40 -mt-10 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        
        <h2 className="hero-heading font-black uppercase leading-none tracking-tight mb-8"
            style={{ fontSize: 'clamp(3rem, 10vw, 120px)' }}>
          Let's Build.
        </h2>

        <p className="text-primary/70 font-medium max-w-lg mb-12 sm:mb-16"
           style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)' }}>
          Ready to engineer a scalable AI system or robust backend architecture? Let's discuss your technical constraints.
        </p>

        <motion.a 
          href="mailto:hello@ayesharasheed.com"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative flex items-center justify-center rounded-full overflow-hidden"
          style={{
            background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
            boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
            outline: '2px solid white',
            outlineOffset: '-3px'
          }}
        >
          <span className="text-white font-black uppercase tracking-widest px-10 py-4 sm:px-14 sm:py-5 md:px-16 md:py-6 text-sm sm:text-base md:text-lg relative z-10">
            hello@ayesharasheed.com
          </span>
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300 z-10"></div>
        </motion.a>

        <div className="flex gap-8 mt-20 text-primary/40 font-bold uppercase tracking-widest text-xs sm:text-sm">
          <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-primary transition-colors">GitHub</a>
          <a href="#" className="hover:text-primary transition-colors">Twitter</a>
        </div>
        
        <div className="mt-16 text-primary/30 font-medium text-xs tracking-wider uppercase">
          © {new Date().getFullYear()} Ayesha Rasheed. Engineered for Production.
        </div>

      </div>
    </section>
  );
};
