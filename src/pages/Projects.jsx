import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ExternalLink, X, Code, CheckCircle2 } from 'lucide-react'
import { GithubIcon } from '../components/Icons'
import { transitionPremium, fadeUp, staggerContainer } from '../utils/motion'
import './Projects.css'

const categories = ['All', 'AI & LLMs', 'Computer Vision', 'Machine Learning', 'Full Stack']

// "Full Stack" encompasses projects that have a web/API layer as a primary deliverable
const FULLSTACK_CATEGORIES = ['AI & LLMs', 'Machine Learning']

// Shared with the home page's featured projects.
// eslint-disable-next-line react-refresh/only-export-components
export const projects = [
  {
    id: 1,
    category: 'AI & LLMs',
    title: 'SmartHire AI',
    subtitle: 'AI-Assisted Resume Screening & Evaluation',
    desc: 'A real recruitment tool that compares candidate resumes against job criteria using three LLM providers with automatic fallback when one goes down.',
    longDesc: 'Built an end-to-end recruitment platform that parses candidate resumes and performs LLM-driven structured scoring against job requisitions. Integrated Groq, Gemini, and OpenRouter with automatic offline fallback mechanisms. Implemented JWT authentication, bcrypt password hashing, role-based access control, document upload validation, and caching. Tested with 50+ resumes to support human HR decision-making.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Groq API', 'Gemini API', 'OpenRouter', 'JWT'],
    stats: ['50+ Resumes Evaluated', 'Multi-LLM Fallback', 'Role-Based Access'],
    img: '/assets/project-smartHire.png',
    liveUrl: 'https://smarthire-rust.vercel.app/',
    repoUrl: 'https://github.com/ayse-hatun/SmartHire-AI',
    deployed: true,
  },
  {
    id: 2,
    category: 'AI & LLMs',
    title: 'Python Buddy',
    subtitle: 'Gamified Python Learning Platform',
    desc: 'Interactive Python learning app for beginners with AI tutoring, real-time code debugging, quizzes, and a quest track with XP and badges.',
    longDesc: 'Designed and deployed an interactive gamified web application for beginner Python students. Integrated Gemini API for conversational AI tutoring, interactive quizzes, automated debugging feedback, and progressive coding challenges with XP, badges, and rewards. Built with Gradio backend and high-performance Vercel frontend.',
    tech: ['Python', 'Gradio', 'Gemini API', 'JavaScript', 'HTML5/CSS3', 'Vercel'],
    stats: ['Gamified Quest Track', 'Live AI Debugging', 'Zero-Config Playground'],
    img: '/assets/project-pythonbuddy.png',
    liveUrl: 'https://pythonbuddy.vercel.app/',
    repoUrl: 'https://github.com/ayse-hatun/Python-Buddy',
    deployed: true,
  },
  {
    id: 3,
    category: 'Machine Learning',
    title: 'Nexus IT Support Assistant',
    subtitle: 'TF-IDF Retrieval Incident Troubleshooting Chatbot',
    desc: 'Domain-specific IT support bot using hybrid TF-IDF retrieval and cosine similarity with confidence-aware fallback for uncertain tickets.',
    longDesc: 'Developed a domain-specific IT support troubleshooting bot prototype utilizing hybrid TF-IDF vector retrieval, cosine similarity matching, and confidence thresholds. Provides sub-second resolution suggestions for system administrators and end-users, with seamless fallback for uncertain incident tickets.',
    tech: ['FastAPI', 'Gradio', 'Python', 'TF-IDF Retrieval', 'Scikit-Learn'],
    stats: ['Hybrid Vector Match', 'Confidence Thresholding', 'Sub-second Response'],
    img: '/assets/project-nexus.png',
    liveUrl: null,
    repoUrl: 'https://github.com/ayse-hatun/Nexus-IT-Support-Assistant',
    deployed: false,
  },
  {
    id: 4,
    category: 'Computer Vision',
    title: 'Pigment-Vitiligo-ViT',
    subtitle: 'Vision Transformer Dermatological Study',
    desc: 'Research pipeline exploring Vision Transformers (ViT & Swin) on dermatological image classification with self-attention map visualization.',
    longDesc: 'Experimental image classification pipeline investigating transfer learning on Vision Transformers (ViT / Swin) backbones. Analyzed self-attention maps for lesion features and benchmarked performance against standard CNN models. Educational and research-oriented prototype; not clinically validated.',
    tech: ['PyTorch', 'Vision Transformers (ViT/Swin)', 'Transfer Learning', 'Python', 'OpenCV'],
    stats: ['Self-Attention Visuals', 'Transfer Learning', 'Research Prototype'],
    img: '/assets/pigment.png',
    liveUrl: null,
    repoUrl: 'https://github.com/ayse-hatun/Pigment-Vitiligo-ViT',
    deployed: false,
  },
  {
    id: 5,
    category: 'Computer Vision',
    title: 'LeafCheck',
    subtitle: 'Plant Crop Health & Leaf Disease Classifier',
    desc: 'Crop disease detector that classifies plant leaf conditions from field photos using CNN transfer learning, deployed with a Flask inference UI.',
    longDesc: 'Built an educational crop-disease detector to classify plant leaf diseases from images. Applied transfer learning on deep convolutional backbones with data augmentation and deployed the inference pipeline with a Flask web interface for instantaneous diagnosis.',
    tech: ['TensorFlow/Keras', 'CNNs', 'Flask', 'OpenCV', 'Python', 'NumPy'],
    stats: ['Multi-Crop Diagnostic', 'Augmented Pipeline', 'Flask Inference API'],
    img: '/assets/project-vision.png',
    liveUrl: null,
    repoUrl: 'https://github.com/ayse-hatun/LeafCheck',
    deployed: false,
  },
  {
    id: 6,
    category: 'Computer Vision',
    title: 'Oral Cancer Detector',
    subtitle: 'Medical Image Classification Prototype',
    desc: 'CNN pipeline trained on oral lesion images, with sensitivity, specificity, and confusion matrix evaluation to study model reliability.',
    longDesc: 'Developed a convolutional neural network pipeline trained on medical image categories for oral lesion classification. Conducted rigorous sensitivity, specificity, and confusion matrix evaluations to study model reliability. Experimental and informational prototype only.',
    tech: ['Python', 'TensorFlow', 'CNN Backbones', 'Scikit-Learn Metrics', 'Flask'],
    stats: ['Sensitivity/Specificity Analysis', 'Binary & Multi-class', 'Informational Only'],
    img: '/assets/project-vision-oralCancer.png',
    liveUrl: null,
    repoUrl: 'https://github.com/ayse-hatun/Oral-Cancer-Detector',
    deployed: false,
  },
  {
    id: 7,
    category: 'Machine Learning',
    title: 'Customer Intelligence & MallIQ',
    subtitle: 'Clustering & Predictive Behavior Analytics',
    desc: 'Customer segmentation and purchase prediction using DBSCAN clustering and Random Forest, wrapped in a Flask exploration dashboard.',
    longDesc: 'End-to-end data science and clustering application analyzing multi-dimensional customer behavioral data. Implemented DBSCAN for outlier-resistant customer segmentation and Random Forest models to predict purchase potential, wrapped in an interactive Flask exploration dashboard.',
    tech: ['Python', 'Scikit-Learn', 'DBSCAN', 'Random Forest', 'Pandas', 'Flask'],
    stats: ['Outlier-Resistant DBSCAN', 'Random Forest Predictor', 'Flask Dashboard'],
    img: '/assets/project-customerIQ.png',
    liveUrl: null,
    repoUrl: 'https://github.com/ayse-hatun/Customer-Intelligence-MallIQ',
    deployed: false,
  },
  {
    id: 8,
    category: 'Machine Learning',
    title: 'MallIQ Footfall Analysis',
    subtitle: 'Retail Footfall & Trajectory Clustering',
    desc: 'Spatial analytics model identifying high-density shopping corridors and basket trends from retail foot-traffic data.',
    longDesc: 'Applied clustering algorithms and statistical modeling to retail foot-traffic patterns, helping identify high-density shopping corridors and basket size trends with rich exploratory data visualizations.',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Matplotlib', 'Seaborn'],
    stats: ['Corridor Density Mapping', 'Clustering Insights', 'Exploratory EDA'],
    img: '/assets/project-MIIQ.png',
    liveUrl: null,
    repoUrl: 'https://github.com/ayse-hatun/MallIQ-Analytics',
    deployed: false,
  },
  {
    id: 9,
    category: 'Machine Learning',
    title: 'Air Quality & ThyroSense',
    subtitle: 'AdaBoost Classifier & OCR Lab Workflow',
    desc: 'Real-time air quality predictor via AdaBoost with adjustable input sliders, plus an OCR-assisted thyroid lab-report extraction pipeline.',
    longDesc: 'Engineered an AdaBoost classification system with user-adjustable environmental inputs via Flask. Also developed ThyroSense — a workflow prototype incorporating OCR data entry from medical lab sheets with human review safeguards.',
    tech: ['Python', 'AdaBoost', 'Flask', 'Tesseract OCR', 'Scikit-Learn'],
    stats: ['Adjustable Input Sliders', 'OCR Lab Data Extraction', 'AdaBoost Ensembles'],
    img: '/assets/thyrosense.png',
    liveUrl: null,
    repoUrl: 'https://github.com/ayse-hatun/ThyroSense-AirQuality',
    deployed: false,
  },
]

export default function Projects() {
  const location = useLocation()
  return <ProjectsPage key={location.key} location={location} />
}

function ProjectsPage({ location }) {
  const [active, setActive]     = useState('All')
  const [selected, setSelected] = useState(() =>
    projects.find(project => project.id === location.state?.openProjectId) ?? null
  )

  const filtered = active === 'All'
    ? projects
    : active === 'Full Stack'
      ? projects.filter(p => FULLSTACK_CATEGORIES.includes(p.category) && p.deployed)
      : projects.filter(p => p.category === active)

  return (
    <motion.main
      className="projects"
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* ── Header ── */}
      <section className="section projects-header">
        <div className="container">
          <motion.div className="section-header" variants={fadeUp}>
            <p className="uppercase-sm">Selected Work &amp; Research / —</p>
            <h1 className="section-title-large">Projects</h1>
            <p className="projects-subtitle">
              Applied AI systems, machine learning prototypes, computer vision experiments, and full-stack web applications.
            </p>
          </motion.div>

          <motion.div 
            className="projects__filters"
            variants={staggerContainer(0.05)}
            initial="initial"
            animate="animate"
          >
            {categories.map(cat => (
              <motion.button
                key={cat}
                variants={fadeUp}
                className={`projects__filter-btn uppercase-sm ${active === cat ? 'active' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Grid ── */}
      <section className="section" style={{ borderBottom: 'none' }}>
        <div className="container">
          <motion.div 
            className="projects__grid-stark"
            variants={staggerContainer(0.1)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <motion.div
                  key={p.id}
                  layout
                  variants={fadeUp}
                  initial="initial"
                  animate="animate"
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  className="project-card-stark"
                  onClick={() => setSelected(p)}
                  data-cursor="VIEW"
                >
                  <div className="project-card-stark__image-wrapper">
                    <motion.img 
                      src={p.img} 
                      alt={p.title} 
                      className="project-card-stark__img"
                      whileHover={{ scale: 1.04 }}
                      transition={transitionPremium}
                      onError={(e) => {
                        e.target.style.display = 'none'
                      }}
                    />
                    <div className="project-card-stark__badge-row">
                      <span className="project-status-tag uppercase-sm">
                        {p.deployed ? '🟢 Deployed' : '📂 GitHub Repo'}
                      </span>
                    </div>
                  </div>

                  <div className="project-card-stark__body">
                    <div className="project-card-stark__meta uppercase-sm">
                      <span>{p.category}</span>
                      <span className="dot-divider">•</span>
                      <span>{p.deployed ? 'Live App' : 'Codebase'}</span>
                    </div>

                    <h3 className="project-card-stark__title">{p.title}</h3>
                    <p className="project-card-stark__desc">{p.desc}</p>

                    <div className="project-card-stark__tech-pills">
                      {p.tech.slice(0, 3).map(t => (
                        <span key={t} className="tech-pill-micro">{t}</span>
                      ))}
                      {p.tech.length > 3 && <span className="tech-pill-micro">+{p.tech.length - 3}</span>}
                    </div>

                    <div className="project-card-stark__footer">
                      <span className="uppercase-sm">Explore Details</span>
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ── Modal (Drawer) ── */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-overlay-stark"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="modal-stark"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={transitionPremium}
              onClick={e => e.stopPropagation()}
            >
              <button className="modal-stark__close" onClick={() => setSelected(null)} aria-label="Close modal">
                <X size={24} strokeWidth={1} />
              </button>

              <div className="modal-stark__content">
                <div className="modal-stark__header-banner">
                  <img src={selected.img} alt={selected.title} className="modal-stark__banner-img" />
                </div>

                <div className="modal-stark__info-tags">
                  <span className="uppercase-sm modal-stark__cat">{selected.category}</span>
                  <span className="uppercase-sm modal-stark__status">
                    {selected.deployed ? '🟢 Live Production' : '📂 Open Source / Research Prototype'}
                  </span>
                </div>

                <h2 className="modal-stark__title">{selected.title}</h2>
                <p className="modal-stark__subtitle">{selected.subtitle}</p>
                
                <div className="modal-stark__divider" />
                
                <p className="modal-stark__desc">{selected.longDesc}</p>

                <div className="modal-stark__section">
                  <p className="uppercase-sm modal-stark__label">Key Highlights</p>
                  <ul className="modal-stark__list">
                    {selected.stats.map(s => (
                      <li key={s} className="uppercase-sm">
                        <CheckCircle2 size={14} className="list-check-icon" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="modal-stark__section">
                  <p className="uppercase-sm modal-stark__label">Technologies &amp; Architecture</p>
                  <div className="modal-stark__tech-wrap">
                    {selected.tech.map(t => (
                      <span key={t} className="tech-pill">{t}</span>
                    ))}
                  </div>
                </div>

                {/* Direct Action Buttons - Always include GitHub Repo link! */}
                <div className="modal-stark__actions">
                  {selected.deployed && selected.liveUrl && (
                    <a 
                      href={selected.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn-primary uppercase-sm"
                    >
                      Live Demo <ExternalLink size={15} />
                    </a>
                  )}

                  <a 
                    href={selected.repoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-link uppercase-sm"
                  >
                    GitHub Repo <GithubIcon size={15} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.main>
  )
}
