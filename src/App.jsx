import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import LocomotiveScroll from 'locomotive-scroll'
import 'locomotive-scroll/dist/locomotive-scroll.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'

export default function App() {
  const location = useLocation()
  const locomotiveScrollRef = useRef(null)

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    locomotiveScrollRef.current = new LocomotiveScroll({
      lenisOptions: {
        wrapper: window,
        content: document.documentElement,
        lerp: 0.1,
        duration: 1.2,
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        smoothTouch: false,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        normalizeWheel: true,
      },
    })

    const handleStop = () => {
      if (locomotiveScrollRef.current?.lenisInstance) {
        locomotiveScrollRef.current.lenisInstance.stop()
      }
    }
    const handleStart = () => {
      if (locomotiveScrollRef.current?.lenisInstance) {
        locomotiveScrollRef.current.lenisInstance.start()
      }
    }

    window.addEventListener('locomotive-scroll:stop', handleStop)
    window.addEventListener('locomotive-scroll:start', handleStart)

    return () => {
      window.removeEventListener('locomotive-scroll:stop', handleStop)
      window.removeEventListener('locomotive-scroll:start', handleStart)
      if (locomotiveScrollRef.current) {
        locomotiveScrollRef.current.destroy()
        locomotiveScrollRef.current = null
      }
    }
  }, [])

  // Scroll to top and update document title on route change
  useEffect(() => {
    const titles = {
      '/': 'Ayesha Rasheed — Applied AI & Full-Stack Engineer',
      '/projects': 'Projects — Ayesha Rasheed',
      '/about': 'About — Ayesha Rasheed',
      '/contact': 'Contact — Ayesha Rasheed',
    }
    document.title = titles[location.pathname] || 'Ayesha Rasheed — Applied AI & Full-Stack Engineer'

    if (locomotiveScrollRef.current) {
      locomotiveScrollRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.pathname])

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <Navbar />
      
      <AnimatePresence mode="wait">
        <motion.div key={location.pathname}>
          {/* Transition Overlay (Exit) */}
          <motion.div
            className="page-wipe"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 0 }}
            exit={{ scaleY: 1 }}
            transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
            style={{ 
              position: 'fixed', 
              top: 0, 
              left: 0, 
              right: 0, 
              bottom: 0, 
              backgroundColor: 'var(--bg-primary)', 
              zIndex: 9999, 
              transformOrigin: 'bottom' 
            }}
          />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <Routes location={location}>
              <Route path="/"        element={<Home />} />
              <Route path="/about"   element={<About />} />
              <Route path="/projects"element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
            <Footer />
          </motion.div>

          {/* Entrance Overlay (Enter) */}
          <motion.div
            className="page-wipe"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
            style={{ 
              position: 'fixed', 
              top: 0, 
              left: 0, 
              right: 0, 
              bottom: 0, 
              backgroundColor: 'var(--bg-primary)', 
              zIndex: 9999, 
              transformOrigin: 'top' 
            }}
          />
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  )
}
