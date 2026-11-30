import { useState, useEffect, useRef } from 'react'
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
    subtitle: 'AI-Assisted Resume Screening & Candidate Evaluation',
    desc: 'Full-stack resume screening platform using Groq, Gemini, and OpenRouter to score candidates against job criteria. Provides decision support for HR teams — not automated hiring.',
    longDesc: 'Built an end-to-end recruitment platform that extracts text from PDF/DOCX resumes and performs LLM-driven structured scoring against job requisitions. Integrated Groq, Gemini, and OpenRouter with automatic provider fallback. Implemented JWT authentication, bcrypt password hashing, role-based access control, and document upload validation. SmartHire is decision support for candidate evaluation — it does not automate hiring decisions or guarantee hiring outcomes.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Groq API', 'Gemini API', 'OpenRouter', 'JWT', 'PDF/DOCX Extraction'],
    stats: ['Multi-LLM Provider Fallback', 'Role-Based Access Control', 'Human-in-the-Loop Screening'],
    img: '/assets/project-smartHire.png',
    liveUrl: 'https://smarthire-rust.vercel.app',
    repoUrl: 'https://github.com/ayse-hatun/AI-Smart-Hiring-System',
    deployed: true,
  },
  {
    id: 2,
    category: 'AI & LLMs',
    title: 'Python Buddy',
    subtitle: 'Gamified AI-Powered Python Learning Platform',
    desc: 'Gamified Python learning platform with AI tutoring, quizzes, debugging assistance, quests, XP, badges, and streaks. FastAPI backend with Gemini and OpenRouter integrations.',
    longDesc: 'Designed and built a gamified web application for beginner Python learners. FastAPI backend with Gemini API and OpenRouter integrations for conversational tutoring, automated quiz generation, debugging feedback, and progressive coding challenges with XP, badges, and streaks. Frontend in custom HTML/CSS/JavaScript. A Gradio console was used for rapid prototyping but is not the user-facing interface.',
    tech: ['Python', 'FastAPI', 'Gemini API', 'OpenRouter', 'JavaScript', 'HTML/CSS'],
    stats: ['Gamified Quest & XP Track', 'AI Debugging Feedback', 'Quiz & Streak System'],
    img: '/assets/project-pythonbuddy.png',
    liveUrl: 'https://pythonbuddy.vercel.app',
    repoUrl: 'https://github.com/ayse-hatun/Python_Buddy-python-gaming-tutor',
    deployed: true,
  },
  {
    id: 3,
    category: 'Machine Learning',
    title: 'Nexus IT Support Assistant',
    subtitle: 'Retrieval-Based IT Support Chatbot',
    desc: 'IT support assistant using TF-IDF word and character features with cosine similarity. Returns clarification when retrieval confidence falls below threshold.',
    longDesc: 'Developed a retrieval-based IT support assistant with a documented FastAPI architecture. Uses hybrid TF-IDF (word and character n-gram features) and cosine similarity to match support queries against a curated knowledge base. Returns clarifying questions when confidence is insufficient. A Gradio test console is documented alongside a custom frontend. Note: the public repository currently omits app.py — the backend implementation cannot be fully verified from the public source. Dataset was intentionally excluded to keep the repository lightweight.',
    tech: ['FastAPI', 'Python', 'TF-IDF', 'Cosine Similarity', 'Scikit-learn'],
    stats: ['Confidence-Aware Retrieval', 'Clarification on Low Confidence', 'GitHub Codebase'],
    img: '/assets/project-nexus.png',
    liveUrl: null,
    repoUrl: 'https://github.com/ayse-hatun/Nexus-IT-Support-Assistant',
    deployed: false,
  },
  {
    id: 4,
    category: 'Computer Vision',
    title: 'Pigment — Vitiligo ViT',
    subtitle: 'ViT-Based Vitiligo Image Classification Prototype',
    desc: 'Binary image classifier using Vision Transformer (ViT-B/16) on healthy skin vs. vitiligo images. Research prototype — not clinically validated or suitable for medical diagnosis.',
    longDesc: 'Built a binary classification prototype using ViT-B/16 (google/vit-base-patch16-224) with PyTorch and Hugging Face Transformers to classify healthy skin vs. vitiligo images. Visualised self-attention maps to understand which image regions influence model predictions. This is an experimental research prototype — it has not undergone clinical validation and must not be used for medical diagnosis.',
    tech: ['PyTorch', 'ViT-B/16', 'Hugging Face Transformers', 'Flask', 'Python'],
    stats: ['ViT-B/16 Backbone', 'Self-Attention Visualisation', 'Research Prototype — Not Medical Advice'],
    img: '/assets/pigment.png',
    liveUrl: null,
    repoUrl: 'https://github.com/ayse-hatun/pigment-vitiligo-vit',
    deployed: false,
  },
  {
    id: 5,
    category: 'Computer Vision',
    title: 'LeafCheck',
    subtitle: 'ViT-Based Plant Leaf Disease Classification',
    desc: 'Classifies potato leaf conditions (early blight, late blight, healthy) from images using ViT-B/16 and Hugging Face Transformers, served via Flask.',
    longDesc: 'Trained a ViT-B/16 (google/vit-base-patch16-224) model on potato leaf disease classification — covering potato early blight, potato late blight, and healthy leaves. Built a Flask web interface for inference. Also manually tested with tomato and Spanish-leaf images to explore model behaviour; the model was trained specifically on potato classes and was not validated for multi-crop or cross-species accuracy.',
    tech: ['ViT-B/16', 'Hugging Face Transformers', 'Flask', 'Python'],
    stats: ['Potato Leaf Disease Classes', 'Flask Inference UI', 'GitHub Codebase'],
    img: '/assets/project-vision.png',
    liveUrl: null,
    repoUrl: 'https://github.com/ayse-hatun/LeafCheck',
    deployed: false,
  },
  {
    id: 6,
    category: 'Computer Vision',
    title: 'SignIQ',
    subtitle: 'Signature Detection & Similarity Verification',
    desc: 'Detects signatures using YOLO (LibreYOLO9m) and compares similarity with a Siamese ConvNeXt-Tiny network. Similarity score does not constitute legal proof of authenticity.',
    longDesc: 'Built a two-stage signature pipeline: a YOLO-based detector (LibreYOLO9m) locates signatures in scanned documents, then a Siamese ConvNeXt-Tiny model computes a similarity score between two signature crops. Backend built with FastAPI, Celery, and Redis for async task handling; storage via PostgreSQL/Supabase or SQLite; frontend in vanilla HTML/CSS/JavaScript. Similarity output is a comparison score — it does not legally prove or disprove signature authenticity.',
    tech: ['FastAPI', 'Celery', 'Redis', 'YOLO (LibreYOLO9m)', 'Siamese ConvNeXt-Tiny', 'PostgreSQL', 'Python'],
    stats: ['Two-Stage Detection + Comparison', 'Async Task Queue', 'GitHub Codebase'],
    img: '/assets/project-signIQ.png',
    liveUrl: null,
    repoUrl: 'https://github.com/ayse-hatun/signIQ',
    deployed: false,
  },
  {
    id: 10,
    category: 'Computer Vision',
    title: 'Oral Cancer Detector',
    subtitle: 'Swin Transformer Oral Lesion Classification Prototype',
    desc: 'Image-classification prototype using a Swin Transformer and Flask for two classes (Cancer / Non-Cancer), with image quality checks, inconclusive-result handling, and PDF report generation.',
    longDesc: 'Built an image-classification prototype using a Swin Transformer backbone and Flask web interface for two classes (Cancer and Non-Cancer). Includes input image quality checks, inconclusive-result handling for uncertain inputs, and automated PDF report generation. This is an experimental image-classification prototype, not a diagnostic tool or clinically validated medical device.',
    tech: ['Python', 'Swin Transformer', 'Flask', 'PDF Report Generation'],
    stats: ['Image Quality Checks', 'Inconclusive-Result Handling', 'Image-Classification Prototype Only'],
    img: '/assets/project-vision-oralCancer.png',
    liveUrl: null,
    repoUrl: 'https://github.com/ayse-hatun/Oral-Cancer-Detector',
    deployed: false,
  },
  {
    id: 7,
    category: 'Machine Learning',
    title: 'MallIQ',
    subtitle: 'Customer Segmentation with Decision Tree',
    desc: 'Customer segmentation app using a Scikit-learn Decision Tree to classify shoppers into five segments based on annual income and spending score.',
    longDesc: 'Built a customer intelligence application that trains a Scikit-learn Decision Tree classifier on annual income and spending score to identify five customer segments. Wrapped in a Flask web interface for interactive input and segment prediction. Uses Joblib for model persistence. This is customer segmentation — it does not perform footfall analytics, visitor counting, or trajectory tracking.',
    tech: ['Python', 'Scikit-learn', 'Decision Tree', 'Flask', 'Joblib', 'HTML/CSS'],
    stats: ['5 Customer Segments', 'Decision Tree Classifier', 'Flask Web UI'],
    img: '/assets/project-customerIQ.png',
    liveUrl: null,
    repoUrl: 'https://github.com/ayse-hatun/malliq-customer-insights',
    deployed: false,
  },
  {
    id: 8,
    category: 'Machine Learning',
    title: 'Lahore Air Quality Classifier',
    subtitle: 'Random Forest Air Quality Classification',
    desc: 'Classifies Lahore air quality as Good or Poor using a Random Forest model trained on PM2.5, PM10, CO, NO2, SO2, ozone, aerosol optical depth, dust, and UV inputs.',
    longDesc: 'Trained a Random Forest classifier on environmental sensor data — PM10, PM2.5, CO, NO2, SO2, ozone, aerosol optical depth, dust, and UV index — to classify air quality as Good or Poor. Served via Flask with user-adjustable input sliders for each environmental parameter. Model persisted with Joblib.',
    tech: ['Python', 'Random Forest', 'Scikit-learn', 'Flask', 'Joblib', 'Pandas'],
    stats: ['9 Environmental Feature Inputs', 'Binary Classification', 'Flask Web UI'],
    img: '/assets/project-lahoreairquality.png',
    liveUrl: null,
    repoUrl: 'https://github.com/ayse-hatun/Lahore_AirQuality_Classifer_Online',
    deployed: false,
  },
  {
    id: 9,
    category: 'Machine Learning',
    title: 'ThyroSense',
    subtitle: 'Thyroid Classification & Lab Report OCR',
    desc: 'Classifies thyroid conditions using a custom Perceptron built from scratch, with Tesseract OCR to extract lab values directly from uploaded report images.',
    longDesc: 'Implemented a custom Perceptron classifier from scratch (no ML library) for thyroid condition classification. Integrated Tesseract OCR (via Pytesseract) to extract lab values from uploaded report images, reducing manual data entry. Served with Flask. The README reports test-set results of 97.75% accuracy, 98.31% recall, 78.38% precision, and 0.8722 F1 — these are repository-reported test metrics, not clinically validated results.',
    tech: ['Python', 'Custom Perceptron (from scratch)', 'Tesseract OCR', 'Pytesseract', 'Flask'],
    stats: ['97.75% Accuracy (Test Set — Repo-Reported)', '98.31% Recall', 'Lab OCR Extraction'],
    img: '/assets/thyrosense.png',
    liveUrl: null,
    repoUrl: 'https://github.com/ayse-hatun/ThyroSense-AI-Powered-Thyroid-Disease-Classification-Lab-OCR',
    deployed: false,
  },
  {
    id: 11,
    category: 'Computer Vision',
    title: 'Unmask — Deepfake Detection API',
    subtitle: 'Vision Transformer & Grad-CAM++ Explainability Service',
    desc: 'FastAPI service and web UI for detecting deepfakes in photos and videos using a Vision Transformer (ViT), MTCNN face cropping, and Grad-CAM++ visual explanation heatmaps.',
    longDesc: 'Built an end-to-end deepfake detection API and interactive web interface using FastAPI, PyTorch, and timm. Uses MTCNN (facenet-pytorch) to detect and crop face regions with configurable margins from images (JPEG, PNG, WEBP) and videos (sampling 20 frames across clips). Classifies media with a Vision Transformer (vit_small_patch16_224) and generates Grad-CAM++ visual explanation heatmaps from the final transformer block to highlight regions influencing model predictions. Note: heatmaps provide visual interpretability, not conclusive legal or forensic proof.',
    tech: ['Python', 'FastAPI', 'PyTorch', 'Vision Transformer (ViT)', 'MTCNN', 'Grad-CAM++', 'OpenCV'],
    stats: ['Image & Video Analysis', 'MTCNN Face Detection', 'Grad-CAM++ Explainability'],
    img: '/assets/project-unmask.png',
    liveUrl: null,
    repoUrl: 'https://github.com/ayse-hatun/Deepfake',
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
  const closeButtonRef = useRef(null)
  const modalRef = useRef(null)
  const triggerRef = useRef(null)

  const handleOpenModal = (project, element) => {
    triggerRef.current = element
    setSelected(project)
  }

  // Manage Escape key, Tab trap, and body scroll lock when modal is open
  useEffect(() => {
    if (!selected) return

    // Notify smooth scrolling to pause outside scroll
    window.dispatchEvent(new CustomEvent('locomotive-scroll:stop'))
    document.body.style.overflow = 'hidden'

    // Focus close button on open
    const timer = setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 50)

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelected(null)
        return
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        )
        if (focusableElements.length === 0) return

        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault()
            lastElement.focus()
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault()
            firstElement.focus()
          }
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
      window.dispatchEvent(new CustomEvent('locomotive-scroll:start'))
      // Return focus to triggering card
      if (triggerRef.current) {
        triggerRef.current.focus()
      }
    }
  }, [selected])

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
              Applied AI systems, machine learning applications, computer vision experiments, and full-stack web software.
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
                  onClick={(e) => handleOpenModal(p, e.currentTarget)}
                  role="button"
                  tabIndex={0}
                  aria-label={`View details for ${p.title}`}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleOpenModal(p, e.currentTarget)}
                  data-cursor="VIEW"
                >
                  <div className="project-card-stark__image-wrapper">
                    {p.img ? (
                      <motion.img 
                        src={p.img} 
                        alt={`${p.title} — ${p.subtitle}`}
                        className="project-card-stark__img"
                        whileHover={{ scale: 1.04 }}
                        transition={transitionPremium}
                        onError={(e) => {
                          e.target.style.display = 'none'
                        }}
                      />
                    ) : (
                      <div className="project-card-stark__placeholder" aria-hidden="true">
                        <span className="project-card-stark__placeholder-title">{p.title}</span>
                        <span className="uppercase-sm">Preview Pending</span>
                      </div>
                    )}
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
              ref={modalRef}
              className="modal-stark"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={transitionPremium}
              onClick={e => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${selected.title} project details`}
            >
              <button 
                ref={closeButtonRef}
                className="modal-stark__close" 
                onClick={() => setSelected(null)} 
                aria-label="Close project details"
              >
                <X size={24} strokeWidth={1} />
              </button>

              <div className="modal-stark__content">
                <div className="modal-stark__header-banner">
                  {selected.img ? (
                    <img src={selected.img} alt={`${selected.title} — ${selected.subtitle}`} className="modal-stark__banner-img" />
                  ) : (
                    <div className="project-card-stark__placeholder" aria-hidden="true">
                      <span className="project-card-stark__placeholder-title">{selected.title}</span>
                      <span className="uppercase-sm">Preview Pending</span>
                    </div>
                  )}
                </div>

                <div className="modal-stark__info-tags">
                  <span className="uppercase-sm modal-stark__cat">{selected.category}</span>
                  <span className="uppercase-sm modal-stark__status">
                    {selected.deployed ? '🟢 Live Application' : '📂 Open Source / Research Prototype'}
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

                {/* Direct Action Buttons */}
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
