import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const capabilities = [
  { num: '01', title: 'AI Systems & Integration', desc: 'Deploying LLMs and machine learning models into production environments with robust API gateways.' },
  { num: '02', title: 'Full-Stack Web Development', desc: 'Architecting scalable React and Next.js frontends powered by high-performance Node.js backends.' },
  { num: '03', title: 'NLP Pipelines', desc: 'Building custom data extraction, classification, and generation workflows utilizing vector databases.' },
  { num: '04', title: 'Database Architecture', desc: 'Designing optimized PostgreSQL and MongoDB schemas for rapid querying and data integrity.' }
];

export const CapabilitiesSection = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const items = containerRef.current.querySelectorAll('.capability-item');
    
    const ctx = gsap.context(() => {
      items.forEach((item) => {
        gsap.fromTo(item, 
          { opacity: 0, y: 50 },
          {
            opacity: 1, 
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="bg-white text-black w-full rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-30">
      <div className="max-w-5xl mx-auto" ref={containerRef}>
        
        <h2 className="font-black uppercase text-center mb-16 sm:mb-20 md:mb-28 text-black"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)', lineHeight: 0.9 }}>
          Capabilities
        </h2>

        <div className="flex flex-col">
          {capabilities.map((cap, i) => (
            <div key={i} className="capability-item flex flex-col md:flex-row md:items-center py-8 sm:py-10 md:py-12 border-b border-black/15 first:border-t">
              <div className="md:w-[30%]">
                <span className="font-black leading-none text-black/90" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>
                  {cap.num}
                </span>
              </div>
              <div className="md:w-[70%] flex flex-col gap-2 mt-4 md:mt-0">
                <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                  {cap.title}
                </h3>
                <p className="font-light leading-relaxed max-w-2xl opacity-70" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}>
                  {cap.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
