import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import Elias from '../components/ui/elias-author-hero'
import { ArrowUpRight, Plus, Minus, ArrowDown } from 'lucide-react'
import { projects } from './Projects'
import './Home.css'

// ── CAPABILITIES DATA — Written by a human, not an AI ──
const services = [
  {
    id: '01',
    title: 'AI & LLM INTEGRATION',
    desc: 'I built SmartHire AI — a real recruitment tool that connects Groq, Gemini, and OpenRouter with automatic fallback when one model goes down. I handle structured JSON outputs, prompt tuning, and offline workflows so the system keeps working when APIs don\'t.',
  },
  {
    id: '02',
    title: 'COMPUTER VISION & DEEP LEARNING',
    desc: 'I\'ve trained Vision Transformers (ViT & Swin) on medical imaging datasets and plant disease classification. I work with transfer learning, self-attention maps, and CNNs — building research prototypes that actually run inference.',
  },
  {
    id: '03',
    title: 'FULL-STACK & API ENGINEERING',
    desc: 'I ship full products — React + Vite frontends, Node/Express or FastAPI backends, MongoDB and Supabase for data, JWT auth, and Vercel deployments. Python Buddy is live at pythonbuddy.vercel.app. SmartHire is live at smarthire-rust.vercel.app.',
  },
  {
    id: '04',
    title: 'TEACHING & TECHNICAL TRAINING',
    desc: 'I run hands-on classes at Akhuwat Foundation IT Center in Kasur — computer fundamentals, digital tools, and practical AI workshops. 273 learners, 100% completion. I write curriculum from scratch and I know which concepts trip beginners up.',
  },
]

// Projects shown as 3D hardcovers in the hero
const HERO_PROJECTS = [
  { label: 'Featured project', title: 'SmartHire AI', coverLines: ['Smart', 'Hire', 'AI'], topics: ['LLMs', 'Node.js', 'React'], art: 'sunrise', colors: { cover: '#f6dfe5', type: '#150e11', spine: '#881337' }, chapter: 'Case study', chapterTitle: 'Never down', text: 'A recruiting tool that scores resumes against job criteria. When one LLM provider fails, Groq, Gemini or OpenRouter takes over, so the product keeps working.' },
  { label: 'Also built', title: 'Python Buddy', coverLines: ['Python', 'Buddy'], topics: ['Gradio', 'Gemini', 'EdTech'], art: 'lamp', colors: { cover: '#d3e3d2', type: '#150e11', spine: '#8fb59a' }, chapter: 'Case study', chapterTitle: 'Learn by questing', text: 'A gamified Python tutor with XP, quizzes and an AI that explains your bugs, built for the beginners I teach.' },
  { label: 'Also built', title: 'LeafCheck', coverLines: ['Leaf', 'Check'], topics: ['CNN', 'Flask', 'Vision'], art: 'path', colors: { cover: '#e2daf0', type: '#150e11', spine: '#b4a6d8' }, chapter: 'Case study', chapterTitle: 'Photo to diagnosis', text: 'Photograph a leaf, get a diagnosis. A CNN with transfer learning behind a small Flask interface.' },
  { label: 'Also built', title: 'Pigment ViT', coverLines: ['Pigment', 'ViT'], topics: ['PyTorch', 'ViT', 'Swin'], art: 'days', colors: { cover: '#efe6dc', type: '#150e11', spine: '#c81e4b' }, chapter: 'Case study', chapterTitle: 'What the model sees', text: 'Vision Transformers on dermatology images, with attention maps that show what the model looks at, not just what it predicts.' },
]

const stats = [
  { value: '273+', label: 'Learners Trained', side: 'left' },
  { value: '10+',  label: 'Projects Shipped', side: 'left' },
  { value: '3.58', label: 'CGPA — GCUF CS', side: 'right' },
  { value: '2',    label: 'Live Products', side: 'right' },
]

const statsLeft  = stats.filter(s => s.side === 'left')
const statsRight = stats.filter(s => s.side === 'right')

// Use 4 featured projects from the canonical projects list
const FEATURED_IDS = [1, 2, 4, 5]

export default function Home() {
  const [openService, setOpenService] = useState('01')
  const navigate = useNavigate()

  const featuredProjects = projects.filter(p => FEATURED_IDS.includes(p.id))

  return (
    <motion.main
      className="home"
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* ── HERO (Elias-style animated hero) ── */}
      <Elias
        navigate={navigate}
        status={{ label: 'Open to work', detail: 'AI Engineer · ML Engineer · Full-Stack' }}
        name={{ first: 'Ayesha', last: 'Rasheed' }}
        intro={{
          roles: ['AI/ML', 'Full-Stack', 'Instructor'],
          headline: ['AI tools that get', 'people hired, and', 'teach them Python.'],
          description: 'CS graduate from GCUF. I build LLM and computer-vision products, ship them live, and teach 273 learners the tech I build.',
        }}
        cta={{ label: 'Download CV', href: '/uploads/Ayesha_rasheed_AIML_Engineer.pdf', download: 'Ayesha_Rasheed_CV.pdf' }}
        portrait={{ src: '/assets/portrait-hero.webp', width: 640, height: 880, alt: 'Ayesha Rasheed in a sage abaya and burgundy floral hijab, lifting her sunglasses' }}
        books={HERO_PROJECTS}
        bookCard={{ href: '/projects', open: 'Open', close: 'Close and show the next project', folio: '1' }}
        letter={{
          eyebrow: 'A note to recruiters',
          greeting: 'Dear hiring team,',
          stamp: 'Let’s talk',
          postmark: 'Arrives',
          seal: 'A',
          sealing: 'On its way to you',
          messages: [
            'I build AI features that keep working when an API goes down.',
            'I have taught 273 learners to use the tech I ship.',
            'I compare models properly: ViT against CNN, with numbers.',
            'I am looking for AI Engineer, ML Engineer, or Full-Stack roles. Let’s talk.',
          ],
          counter: 'Note',
        }}
        socialLinks={[
          { label: 'GitHub', href: 'https://github.com/ayse-hatun' },
          { label: 'LinkedIn', href: 'https://linkedin.com/in/ayesha-rasheed-khan' },
          { label: 'Email', href: 'mailto:ayesharasheedkhan64@gmail.com' },
        ]}
      />

      {/* ── CAPABILITIES ── */}
      <section className="section services">
        <div className="container">
          <div className="services__header-row">
            <h2 className="section-title-large">CAPABILITIES</h2>
            <div className="services__badge uppercase-sm">
              WHAT I DO <span>■</span>
            </div>
          </div>

          <div className="services__list">
            {services.map((service) => (
              <div
                key={service.id}
                className={`service-item ${openService === service.id ? 'active' : ''}`}
                onClick={() => setOpenService(openService === service.id ? null : service.id)}
              >
                <div className="service-item__header">
                  <h3>{service.title}</h3>
                  {openService === service.id ? <Minus size={22} /> : <Plus size={22} />}
                </div>
                <AnimatePresence>
                  {openService === service.id && (
                    <motion.div
                      className="service-item__content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      <p>{service.desc}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT SNAPSHOT ── */}
      <section className="section about-inspo">
        <div className="container">
          <div className="about-inspo__header">
            <span className="about-inspo__pill uppercase-sm">ABOUT ME</span>
            <h2 className="about-inspo__headline">
              CS graduate from GCUF who builds real AI systems,
              ships live products, and teaches people how to use them.
            </h2>
          </div>

          <div className="about-inspo__stage">
            {/* Left Stats */}
            <div className="about-inspo__stats-col stats-left">
              {statsLeft.map((s, i) => (
                <div key={i} className="inspo-stat-box">
                  <span className="inspo-stat-value">{s.value}</span>
                  <span className="inspo-stat-label">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Center Portrait */}
            <div className="about-inspo__center-portrait">
              <div className="about-inspo__circle-bg">
                <img
                  src="/assets/hero3d.png"
                  alt="Ayesha Rasheed"
                  className="about-inspo__circle-img"
                  onError={(e) => { e.target.src = '/uploads/hero3d.png' }}
                />
              </div>

              <a
                href="/uploads/Ayesha_rasheed_AIML_Engineer.pdf"
                className="about-inspo__download-badge"
                target="_blank"
                rel="noopener noreferrer"
                download="Ayesha_Rasheed_AIML_Engineer.pdf"
                title="Download CV"
              >
                <span className="badge-cv-label">GET<br />MY CV</span>
                <ArrowDown size={14} className="badge-arrow-down" />
              </a>
            </div>

            {/* Right Stats */}
            <div className="about-inspo__stats-col stats-right">
              {statsRight.map((s, i) => (
                <div key={i} className="inspo-stat-box">
                  <span className="inspo-stat-value">{s.value}</span>
                  <span className="inspo-stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED WORK ── */}
      <section className="section portfolio">
        <div className="container">
          <div className="portfolio__header">
            <h2 className="section-title-large">SELECTED<br />WORK</h2>
          </div>

          <div className="portfolio__grid-inspo">
            {featuredProjects.map((project) => (
              <motion.div
                key={project.id}
                className="portfolio-card-inspo"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                {/* Each card links to /projects with a hash anchor for the specific project */}
                <Link
                  to={`/projects`}
                  state={{ openProjectId: project.id }}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div className="portfolio-card-inspo__img-container">
                    <div className="portfolio-card-inspo__light-overlay" />
                    <img
                      src={project.img}
                      alt={project.title}
                      className="portfolio-card-inspo__img"
                    />
                    <div className="portfolio-card-inspo__tag uppercase-sm">
                      <span>{project.title}</span>
                      <ArrowUpRight size={14} />
                    </div>
                  </div>

                  <div className="portfolio-card-inspo__footer">
                    <span className="portfolio-card-inspo__category">{project.category}</span>
                    {project.deployed && (
                      <span className="portfolio-card-inspo__live-dot">
                        <span className="live-dot-pulse" />
                        Live
                      </span>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="portfolio__footer">
            <Link to="/projects" className="btn-final uppercase-sm">VIEW ALL PROJECTS</Link>
          </div>
        </div>
      </section>
    </motion.main>
  )
}
