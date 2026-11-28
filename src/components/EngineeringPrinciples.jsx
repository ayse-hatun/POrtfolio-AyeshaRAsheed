import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const principles = [
  "Build for reliability before scale.",
  "Prefer measurable outcomes over model hype.",
  "Design AI systems with human oversight.",
  "Optimize for maintainability, not just speed.",
  "Treat architecture as a product feature."
];

export const EngineeringPrinciples = () => {
  const listRef = useRef(null);

  useEffect(() => {
    const items = listRef.current.querySelectorAll('.principle-item');
    
    const ctx = gsap.context(() => {
      gsap.fromTo(items, 
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 80%",
          }
        }
      );
    }, listRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-white text-black w-full rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 relative z-50 -mt-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 md:gap-20">
        
        <div className="md:w-[40%] flex flex-col justify-center">
          <h2 className="font-black uppercase leading-none tracking-tight mb-6"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 80px)' }}>
            Engineering<br />Mindset
          </h2>
          <p className="font-medium text-black/60 max-w-sm text-sm sm:text-base">
            Technical decisions define the ceiling of product potential. These are the core principles that guide my system design and integration workflows.
          </p>
        </div>

        <div className="md:w-[60%] flex items-center" ref={listRef}>
          <ul className="flex flex-col gap-6 sm:gap-8 w-full">
            {principles.map((principle, index) => (
              <li key={index} className="principle-item flex items-center gap-6 border-b border-black/10 pb-6 last:border-0">
                <span className="font-black text-black/20 text-2xl sm:text-3xl">
                  {(index + 1).toString().padStart(2, '0')}
                </span>
                <span className="font-bold uppercase text-lg sm:text-xl md:text-2xl tracking-wide">
                  {principle}
                </span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
};
