import React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: '01',
    title: 'SmartHire AI',
    role: 'Production SaaS',
    architecture: 'React Frontend → FastAPI Backend → Resume Parser → Scoring Engine → PostgreSQL',
    challenge: 'Resume formats varied significantly, causing parse failures.',
    decision: 'Added a strict preprocessing and normalization pipeline before candidate ranking.',
    tradeoff: 'Slightly increased processing latency (by ~40ms) but greatly improved parsing consistency.',
    metrics: ['< 200ms API Latency', '94% Parsing Accuracy', 'Processes 10k+ Resumes/Min'],
    images: {
      left1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
      left2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
      right: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85'
    }
  },
  {
    id: '02',
    title: 'Voice to Invoice',
    role: 'NLP Pipeline',
    architecture: 'Audio Input → Speech Recognition → NLP Extraction → Invoice Generator → Validation → DB Storage',
    challenge: 'Background noise led to incorrect billing figures.',
    decision: 'Implemented a strict schema validation and confidence-score rejection engine.',
    tradeoff: 'Rejects 5% of low-quality audio upfront, but guarantees zero incorrect invoices reach the client.',
    metrics: ['98% Entity Recognition', '80% Less Manual Entry Time', 'Real-time Processing'],
    images: {
      left1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
      left2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
      right: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85'
    }
  },
  {
    id: '03',
    title: 'Enterprise Platform',
    role: 'Full-Stack Architecture',
    architecture: 'Client App → GraphQL Gateway → Load Balancer → Core Microservices → Vector DB',
    challenge: 'Monolithic backend was failing under heavy search loads.',
    decision: 'Decoupled search services and implemented a dedicated Vector DB for semantic queries.',
    tradeoff: 'Initial development time increased by 2 weeks, but search scalability became virtually infinite.',
    metrics: ['O(1) Search Complexity', '99.99% Uptime', 'Supports 1M+ DAU'],
    images: {
      left1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
      left2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
      right: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85'
    }
  }
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="bg-dark w-full rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-40 -mt-10 sm:-mt-12 md:-mt-14 pb-40">
      <div className="max-w-5xl mx-auto">
        
        <h2 className="hero-heading font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)', lineHeight: 0.9 }}>
          Case Studies
        </h2>

        <div className="flex flex-col gap-8 relative">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="sticky top-24 md:top-32 w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border border-primary/20 bg-dark p-6 sm:p-10 md:p-12 shadow-2xl flex flex-col gap-8"
              style={{ top: `calc(6rem + ${index * 2}rem)` }}
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row justify-between md:items-end border-b border-primary/10 pb-6">
                <div>
                  <span className="text-primary/50 font-black text-2xl mb-2 block">{project.id}</span>
                  <h3 className="hero-heading font-black uppercase text-4xl sm:text-5xl md:text-6xl tracking-tight leading-none">
                    {project.title}
                  </h3>
                  <span className="text-primary font-medium tracking-widest uppercase text-sm mt-4 block">
                    {project.role}
                  </span>
                </div>
              </div>

              {/* Architecture & Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-4">
                <div className="flex flex-col gap-6">
                  <div>
                    <h4 className="text-primary/60 uppercase tracking-widest text-xs font-bold mb-3">System Architecture</h4>
                    <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10">
                      <p className="text-primary font-mono text-xs sm:text-sm leading-relaxed">
                        {project.architecture.split(' → ').map((node, i, arr) => (
                          <React.Fragment key={i}>
                            <span className="text-white font-medium">{node}</span>
                            {i !== arr.length - 1 && <span className="text-primary/40 mx-2">→</span>}
                          </React.Fragment>
                        ))}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-primary/60 uppercase tracking-widest text-xs font-bold mb-3">Performance Metrics</h4>
                    <div className="flex flex-wrap gap-3">
                      {project.metrics.map((metric, i) => (
                        <span key={i} className="px-4 py-2 rounded-full border border-primary/20 text-primary text-xs font-medium">
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Engineering Tradeoffs */}
                <div className="flex flex-col gap-6">
                  <h4 className="text-primary/60 uppercase tracking-widest text-xs font-bold mb-1">Engineering Decisions</h4>
                  <div className="flex flex-col gap-4">
                    <div className="border-l-2 border-red-500/50 pl-4">
                      <span className="block text-white font-bold text-xs uppercase mb-1">Challenge</span>
                      <p className="text-primary/80 text-sm">{project.challenge}</p>
                    </div>
                    <div className="border-l-2 border-blue-500/50 pl-4">
                      <span className="block text-white font-bold text-xs uppercase mb-1">Decision</span>
                      <p className="text-primary/80 text-sm">{project.decision}</p>
                    </div>
                    <div className="border-l-2 border-orange-500/50 pl-4">
                      <span className="block text-white font-bold text-xs uppercase mb-1">Tradeoff</span>
                      <p className="text-primary/80 text-sm">{project.tradeoff}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Image Grid */}
              <div className="flex flex-col md:flex-row gap-4 mt-8 w-full h-[350px] sm:h-[450px] md:h-[550px]">
                {/* Left Column (40%) - Two Stacked Images */}
                <div className="w-full md:w-[40%] flex flex-col gap-4 h-full">
                  <div className="h-[40%] w-full rounded-3xl overflow-hidden">
                    <img src={project.images.left1} alt="Project Detail 1" className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-500" />
                  </div>
                  <div className="h-[60%] w-full rounded-3xl overflow-hidden">
                    <img src={project.images.left2} alt="Project Detail 2" className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-500" />
                  </div>
                </div>
                {/* Right Column (60%) - One Tall Image */}
                <div className="w-full md:w-[60%] h-full rounded-3xl overflow-hidden">
                  <img src={project.images.right} alt="Project Main Overview" className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-500" />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
