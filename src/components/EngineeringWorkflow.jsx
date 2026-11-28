import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const workflowSteps = [
  { step: '01', title: 'Problem Analysis', desc: 'Defining the exact business constraint and mapping AI requirements.' },
  { step: '02', title: 'System Design', desc: 'Architecting the data flow, endpoints, and selecting optimal models.' },
  { step: '03', title: 'Backend Architecture', desc: 'Building robust, highly concurrent APIs (FastAPI) and databases.' },
  { step: '04', title: 'AI Integration', desc: 'Connecting LLMs/NLP parsers with fallback layers and validation.' },
  { step: '05', title: 'Testing & QA', desc: 'Stress testing model hallucination rates and latency optimization.' },
  { step: '06', title: 'Deployment', desc: 'Containerizing services for resilient cloud environments.' },
  { step: '07', title: 'Monitoring', desc: 'Setting up logging dashboards for model drift and system health.' },
];

export const EngineeringWorkflow = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const items = containerRef.current.querySelectorAll('.workflow-item');
    
    const ctx = gsap.context(() => {
      items.forEach((item) => {
        gsap.fromTo(item, 
          { opacity: 0, x: -50 },
          {
            opacity: 1, 
            x: 0,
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
    <section className="bg-dark w-full px-5 sm:px-8 md:px-10 py-16 md:py-24 relative z-20">
      <div className="max-w-4xl mx-auto" ref={containerRef}>
        <h3 className="text-primary font-black uppercase text-2xl md:text-4xl mb-12 border-b border-primary/20 pb-4">
          Engineering Workflow
        </h3>
        
        <div className="relative border-l-2 border-primary/20 pl-8 md:pl-12 ml-4 md:ml-6 flex flex-col gap-10">
          {workflowSteps.map((item, index) => (
            <div key={index} className="workflow-item relative group">
              {/* Timeline dot */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1 w-4 h-4 rounded-full bg-dark border-2 border-primary group-hover:bg-primary transition-colors duration-300"></div>
              
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                <span className="hero-heading font-black text-3xl md:text-4xl leading-none">
                  {item.step}
                </span>
                <div className="flex-1">
                  <h4 className="text-white font-medium text-xl md:text-2xl uppercase tracking-wide mb-2">
                    {item.title}
                  </h4>
                  <p className="text-primary/70 font-light text-sm md:text-base max-w-xl">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
