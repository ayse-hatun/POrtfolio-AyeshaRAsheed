import { motion } from 'framer-motion'
import { 
  Brain, 
  Briefcase, 
  GraduationCap, 
  Cpu, 
  Star, 
  Code2, 
  Layers, 
  Database, 
  Coffee, 
  Sparkles, 
  BookOpen, 
  Globe,
  Bot
} from 'lucide-react'
import { transitionPremium, fadeUp, staggerContainer } from '../utils/motion'
import './About.css'

const timeline = [
  { 
    year: '2022–2026', 
    title: 'BS COMPUTER SCIENCE — 1ST POSITION HOLDER & GOLD MEDALIST (CGPA 3.59/4.00)', 
    desc: 'Government College University Faisalabad (GCUF). Graduated 1st in batch as Gold Medalist with a 3.59/4.00 CGPA, focusing on core computing, algorithm design, data structures, and practical machine learning.', 
    icon: <GraduationCap size={20} strokeWidth={1} /> 
  },
  { 
    year: 'Jan 2025–Present', 
    title: 'IT INSTRUCTOR — AKHUWAT FOUNDATION', 
    desc: 'Mustafabad, Kasur, Pakistan. Trained 273+ learners in digital literacy, computer fundamentals, productivity tools, and practical AI prompting. Maintained a 100% course completion rate.', 
    icon: <Briefcase size={20} strokeWidth={1} /> 
  },
  { 
    year: '2026', 
    title: 'AI/ML INDUSTRIAL TRAINING — NETSOL / NIAI × NAVTTC', 
    desc: 'Completed 3-month hands-on industrial training. Built air-quality prediction models, thyroid inference pipelines, clustering evaluations, and Flask deployments.', 
    icon: <Cpu size={20} strokeWidth={1} /> 
  },
  { 
    year: '2025–2026', 
    title: 'AI/LLM & FULL-STACK PROJECTS', 
    desc: 'Built and deployed SmartHire AI (multi-LLM resume screening platform) and Python Buddy (gamified Python learning platform), alongside Vision Transformer and ML prototypes.', 
    icon: <Star size={20} strokeWidth={1} /> 
  },
]

const skillCategories = [
  {
    title: 'PROGRAMMING & DATA',
    icon: <Code2 size={24} strokeWidth={1} />,
    skills: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'Pandas', 'NumPy', 'Data Cleaning & EDA']
  },
  {
    title: 'MACHINE LEARNING',
    icon: <Cpu size={24} strokeWidth={1} />,
    skills: ['Scikit-learn', 'Random Forest', 'Decision Tree', 'Custom Perceptron', 'TF-IDF Retrieval', 'Model Evaluation']
  },
  {
    title: 'DEEP LEARNING & VISION',
    icon: <Brain size={24} strokeWidth={1} />,
    skills: ['PyTorch', 'Hugging Face Transformers', 'Vision Transformers (ViT-B/16)', 'YOLO (LibreYOLO9m)', 'ConvNeXt-Tiny', 'Tesseract OCR']
  },
  {
    title: 'AI & LLM INTEGRATION',
    icon: <Bot size={24} strokeWidth={1} />,
    skills: ['Gemini API', 'Groq API', 'OpenRouter', 'Structured Outputs', 'Prompt Design', 'PDF/DOCX Extraction']
  },
  {
    title: 'WEB & BACKEND APIS',
    icon: <Layers size={24} strokeWidth={1} />,
    skills: ['React.js / Vite', 'Node.js / Express', 'FastAPI', 'Flask', 'Celery & Redis', 'REST APIs', 'JWT & Bcrypt']
  },
  {
    title: 'DATABASE & DEPLOYMENT',
    icon: <Database size={24} strokeWidth={1} />,
    skills: ['MongoDB', 'PostgreSQL / Supabase', 'SQLite', 'Git & GitHub', 'Vercel Deployment']
  },
]

const funFacts = [
  {
    icon: <Coffee size={32} strokeWidth={1} />,
    title: 'Chai Powered',
    desc: 'Every debugging session that ended in a breakthrough happened over chai. No coincidence.',
  },
  {
    icon: <Brain size={32} strokeWidth={1} />,
    title: 'Evaluation-Focused',
    desc: 'I care about choosing the right model for the problem — comparing architectures, checking edge cases, and documenting what a prototype actually proves.',
  },
  {
    icon: <BookOpen size={32} strokeWidth={1} />,
    title: 'I Teach What I Build',
    desc: 'My 273 students at Akhuwat IT Center learned using real tools, not slides. When something ships, I explain how it works.',
  },
  {
    icon: <Globe size={32} strokeWidth={1} />,
    title: 'Problem-Oriented Work',
    desc: 'My projects focus on real application areas — candidate screening support, plant disease identification, air quality classification, and IT troubleshooting. Each one was built to explore a concrete use case.',
  },
]

export default function About() {
  return (
    <motion.main
      className="about"
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* ── Header ── */}
      <section className="section about-hero">
        <div className="container">
          <div className="about-hero__grid">
            <motion.div 
              className="about-hero__meta uppercase-sm"
              variants={fadeUp}
              transition={{ delay: 0.2 }}
            >
              (ABOUT AYESHA)<br />ENGINEERING &amp; AI
            </motion.div>
            <motion.div 
              className="about-hero__content"
              variants={fadeUp}
              transition={{ delay: 0.4 }}
            >
              <h1 className="about-hero__title">
                Applied AI &amp; Full-Stack Software Engineer, IT Instructor
              </h1>
              <p className="about-hero__desc">
                I'm <strong>Ayesha Rasheed</strong> — a Computer Science graduate (GCUF, CGPA 3.59/4.00, 1st Position Holder &amp; Gold Medalist) with hands-on experience building Python-based machine-learning applications, AI/LLM-enabled web systems, computer-vision experiments, and full-stack web interfaces.
              </p>
              <p className="about-hero__desc" style={{ marginTop: '1rem' }}>
                Alongside building software like <em>SmartHire AI</em> and <em>Python Buddy</em>, I serve as an IT Instructor at the Akhuwat Foundation IT Center, where I have guided 273+ learners in digital literacy, computer fundamentals, and practical AI productivity tools.
              </p>
            </motion.div>
            <motion.div 
              className="about-hero__location uppercase-sm"
              variants={fadeUp}
              transition={{ delay: 0.6 }}
            >
              LOCATED IN<br />KASUR / LAHORE, PK
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Journey ── */}
      <motion.section 
        className="section journey"
        variants={staggerContainer(0.1, 0.2)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-10%" }}
      >
        <div className="container">
          <div className="section-header">
            <motion.p variants={fadeUp} className="uppercase-sm">01. Track Record</motion.p>
            <motion.h2 variants={fadeUp} className="section-title-large">Experience &amp; Education</motion.h2>
          </div>

          <div className="timeline">
            {timeline.map((item) => (
              <motion.div
                key={item.title}
                className="timeline-item"
                variants={{
                  initial: { opacity: 0, x: -20 },
                  animate: { opacity: 1, x: 0, transition: transitionPremium }
                }}
              >
                <div className="timeline-item__meta uppercase-sm">
                   {item.year}
                </div>
                <div className="timeline-item__content">
                  <div className="timeline-item__header">
                    <span className="timeline-item__icon">{item.icon}</span>
                    <h3 className="timeline-item__title">{item.title}</h3>
                  </div>
                  <p className="timeline-item__desc">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── Skills ── */}
      <motion.section 
        className="section skills-section"
        variants={staggerContainer(0.1)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <div className="container">
          <div className="section-header">
            <motion.p variants={fadeUp} className="uppercase-sm">02. Technical Toolkit</motion.p>
            <h2 className="section-title-large">Skills &amp; Technologies</h2>
          </div>

          <div className="skills-grid-stark">
            {skillCategories.map((cat) => (
              <motion.div
                key={cat.title}
                className="skill-card-stark"
                variants={fadeUp}
              >
                <div className="skill-card-stark__icon">{cat.icon}</div>
                <h3 className="skill-card-stark__title">{cat.title}</h3>
                <ul className="skill-card-stark__list">
                  {cat.skills.map(skill => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── Fun Facts ── */}
      <motion.section 
        className="section facts-section"
        variants={staggerContainer(0.1)}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <div className="container">
          <div className="facts-grid-stark">
            {funFacts.map((f) => (
              <motion.div
                key={f.title}
                className="fact-card-stark"
                variants={fadeUp}
                data-cursor="LEARN"
              >
                <div className="fact-card-stark__icon">{f.icon}</div>
                <h4 className="fact-card-stark__title">{f.title}</h4>
                <p className="fact-card-stark__desc">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </motion.main>
  )
}
