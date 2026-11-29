import { useState, useRef, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Sparkles, Brain, Cpu, Code2, Database } from 'lucide-react'
import './Hero3DElement.css'

export default function Hero3DElement() {
  const cardRef = useRef(null)
  const [imageExists, setImageExists] = useState(true)
  const [imageSrc, setImageSrc] = useState('/assets/hero3d.png')

  // Check candidates for hero3d image
  useEffect(() => {
    const candidates = [
      '/assets/hero3d.png',
      '/uploads/hero3d.png',
      '/assets/hero-3d.png',
    ]

    const tryCandidate = (index) => {
      if (index >= candidates.length) {
        setImageExists(false)
        return
      }
      const img = new Image()
      img.src = candidates[index]
      img.onload = () => {
        setImageExists(true)
        setImageSrc(candidates[index])
      }
      img.onerror = () => {
        tryCandidate(index + 1)
      }
    }

    tryCandidate(0)
  }, [])

  // Mouse tilt physics using Framer Motion springs
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springConfig = { damping: 20, stiffness: 200 }
  const mouseX = useSpring(x, springConfig)
  const mouseY = useSpring(y, springConfig)

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ['14deg', '-14deg'])
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ['-16deg', '16deg'])
  const glareX = useTransform(mouseX, [-0.5, 0.5], ['0%', '100%'])
  const glareY = useTransform(mouseY, [-0.5, 0.5], ['0%', '100%'])

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const currentX = (e.clientX - rect.left) / width - 0.5
    const currentY = (e.clientY - rect.top) / height - 0.5
    x.set(currentX)
    y.set(currentY)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div 
      className="hero-3d-wrapper"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div 
        className="hero-3d-stage"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        {/* Background Ambient Glow */}
        <div className="hero-3d-glow" />

        {/* 3D Glass Container Base */}
        <div className="hero-3d-card-body">
          {/* Specular glare overlay following mouse */}
          <motion.div 
            className="hero-3d-glare"
            style={{
              background: useTransform(
                [glareX, glareY],
                ([gx, gy]) =>
                  `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0) 65%)`
              )
            }}
          />

          {/* Holographic grid lines */}
          <div className="hero-3d-grid" />

          {/* Central Portrait / 3D Model Display */}
          <div className="hero-3d-visual-layer">
            {imageExists ? (
              <motion.img 
                src={imageSrc} 
                alt="Ayesha Rasheed" 
                className="hero-3d-portrait-img"
                style={{ transform: 'translateZ(55px)' }}
              />
            ) : (
              <div className="hero-3d-placeholder" style={{ transform: 'translateZ(55px)' }}>
                <div className="hero-3d-avatar-silhouette">
                  <div className="hero-3d-avatar-ring">
                    <Brain className="hero-3d-core-icon" size={68} strokeWidth={1.2} />
                  </div>
                  <span className="hero-3d-avatar-tag uppercase-sm">AI/ML ENGINEER</span>
                  <span className="hero-3d-upload-hint uppercase-sm">3D Portrait Ready</span>
                </div>
              </div>
            )}
          </div>

          {/* 3D Floating Elements with Parallax Depth */}
          <motion.div 
            className="hero-3d-chip chip-python"
            style={{ transform: 'translateZ(75px)' }}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Cpu size={14} className="chip-icon" />
            <span>Python &amp; ML</span>
          </motion.div>

          <motion.div 
            className="hero-3d-chip chip-vision"
            style={{ transform: 'translateZ(90px)' }}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          >
            <Sparkles size={14} className="chip-icon" />
            <span>Vision Transformers</span>
          </motion.div>

          <motion.div 
            className="hero-3d-chip chip-llm"
            style={{ transform: 'translateZ(85px)' }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
          >
            <Brain size={14} className="chip-icon" />
            <span>LLM Integration</span>
          </motion.div>

          <motion.div 
            className="hero-3d-chip chip-fullstack"
            style={{ transform: 'translateZ(70px)' }}
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 1.8 }}
          >
            <Code2 size={14} className="chip-icon" />
            <span>MERN Stack</span>
          </motion.div>

          {/* Bottom Depth Status Bar */}
          <div className="hero-3d-status-bar" style={{ transform: 'translateZ(45px)' }}>
            <span className="status-indicator" />
            <span className="uppercase-sm font-mono">Available for AI Engineer, ML Engineer &amp; Full-Stack Roles</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
