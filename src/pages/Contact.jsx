import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, ArrowRight, Loader2, CheckCircle2, AlertCircle, Clock } from 'lucide-react'
import emailjs from '@emailjs/browser'
import { LinkedinIcon, GithubIcon } from '../components/Icons'
import { fadeUp, staggerContainer } from '../utils/motion'
import Magnetic from '../components/Magnetic'
import './Contact.css'

const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const isEmailConfigured = Boolean(
  EMAILJS_SERVICE_ID &&
  EMAILJS_TEMPLATE_ID &&
  EMAILJS_PUBLIC_KEY &&
  !EMAILJS_SERVICE_ID.startsWith('YOUR_') &&
  !EMAILJS_TEMPLATE_ID.startsWith('YOUR_') &&
  !EMAILJS_PUBLIC_KEY.startsWith('YOUR_')
)

const contactInfo = [
  {
    icon: <Mail size={18} strokeWidth={1} />,
    label: 'EMAIL',
    value: 'ayesharasheedkhan64@gmail.com',
    href: 'mailto:ayesharasheedkhan64@gmail.com',
  },
  {
    icon: <LinkedinIcon size={18} strokeWidth={1} />,
    label: 'LINKEDIN',
    value: 'linkedin.com/in/ayesha-rasheed-khan',
    href: 'https://www.linkedin.com/in/ayesha-rasheed-khan/',
  },
  {
    icon: <GithubIcon size={18} strokeWidth={1} />,
    label: 'GITHUB',
    value: 'github.com/ayse-hatun',
    href: 'https://github.com/ayse-hatun/',
  },
]

export default function Contact() {
  const formRef = useRef(null)
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('')
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const pkTime = time.toLocaleTimeString('en-US', {
    timeZone: 'Asia/Karachi',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  })

  const handleChange = e =>
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setErrorMsg('')

    const name = formData.name.trim()
    const email = formData.email.trim()
    const subject = formData.subject.trim()
    const message = formData.message.trim()

    if (!name || !email || !subject || !message) {
      setErrorMsg('Please fill in your name, email, subject, and message before sending.')
      setStatus('error')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please enter a valid email address.')
      setStatus('error')
      return
    }

    if (!isEmailConfigured) {
      setErrorMsg('Contact form is not configured yet. Please email me directly at ayesharasheedkhan64@gmail.com')
      setStatus('error')
      return
    }

    setStatus('loading')

    // EmailJS template variables — match these to your EmailJS template
    const templateParams = {
      from_name:    name,
      from_email:   email,
      subject,
      message,
      to_name:      'Ayesha',
      reply_to:     email,
    }

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      // Reset after 6 seconds so the user can send another message
      setTimeout(() => setStatus('idle'), 6000)
    } catch (err) {
      console.error('EmailJS error:', err)
      setErrorMsg('Could not send your message. Please email me directly at ayesharasheedkhan64@gmail.com')
      setStatus('error')
      setTimeout(() => setStatus('idle'), 8000)
    }
  }

  return (
    <motion.main
      className="contact"
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* ── Header ── */}
      <section className="section contact-hero">
        <div className="container">
          <motion.div className="section-header" variants={fadeUp}>
            <p className="uppercase-sm">Let's Connect / —</p>
            <h1 className="section-title-large">Get In Touch</h1>
            <p className="contact-subtitle">
              I'm actively looking for AI Engineer, ML Engineer, or Full-Stack roles.
              If you have a project, opportunity, or just want to talk tech — I'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Main Content ── */}
      <section className="section" style={{ borderBottom: 'none' }}>
        <div className="container">
          <div className="contact-grid-stark">
            {/* Form Side */}
            <motion.div
              className="contact-form-side"
              variants={staggerContainer(0.1)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <form
                ref={formRef}
                className="contact-form-stark"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="contact-form-stark__grid">
                  <motion.div className="contact-field-stark" variants={fadeUp}>
                    <label className="contact-field-stark__label" htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      disabled={status === 'loading'}
                    />
                  </motion.div>
                  <motion.div className="contact-field-stark" variants={fadeUp}>
                    <label className="contact-field-stark__label" htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={status === 'loading'}
                    />
                  </motion.div>
                </div>

                <motion.div className="contact-field-stark" variants={fadeUp}>
                  <label className="contact-field-stark__label" htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Role opportunity / Project collaboration / Just saying hi"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    disabled={status === 'loading'}
                  />
                </motion.div>

                <motion.div className="contact-field-stark" variants={fadeUp}>
                  <label className="contact-field-stark__label" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about the role, project, or what's on your mind..."
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={status === 'loading'}
                  />
                </motion.div>

                {/* Error message */}
                {status === 'error' && (
                  <motion.div
                    className="contact-form-error"
                    role="alert"
                    aria-live="polite"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <AlertCircle size={15} />
                    <span>{errorMsg}</span>
                  </motion.div>
                )}

                <motion.button
                  type="submit"
                  variants={fadeUp}
                  className={`contact-submit-btn-stark uppercase-sm ${status}`}
                  disabled={status === 'loading' || status === 'success'}
                  data-cursor="SEND"
                >
                  {status === 'loading' ? (
                    <><Sending /> <Loader2 className="animate-spin" size={16} /></>
                  ) : status === 'success' ? (
                    <><span>Message Sent!</span> <CheckCircle2 size={16} /></>
                  ) : status === 'error' ? (
                    <><span>Try Again</span> <ArrowRight size={16} /></>
                  ) : (
                    <><span>Send Message</span> <ArrowRight size={16} /></>
                  )}
                </motion.button>
              </form>
            </motion.div>

            {/* Info Side */}
            <div className="contact-info-side">
              <motion.div
                className="contact-info-stark"
                variants={staggerContainer(0.1, 0.4)}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                <motion.p className="uppercase-sm contact-info-stark__label" variants={fadeUp}>Direct Channels</motion.p>
                <div className="contact-details-stark">
                  {contactInfo.map((info) => (
                    <motion.div key={info.label} className="contact-detail-stark" variants={fadeUp}>
                      <div className="contact-detail-stark__icon">{info.icon}</div>
                      <div className="contact-detail-stark__body">
                        <p className="uppercase-sm">{info.label}</p>
                        {info.href ? (
                          <Magnetic strength={0.2}>
                            <a
                              href={info.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="contact-detail-stark__value"
                              data-cursor="LINK"
                            >
                              {info.value}
                            </a>
                          </Magnetic>
                        ) : (
                          <span className="contact-detail-stark__value">{info.value}</span>
                        )}
                      </div>
                    </motion.div>
                  ))}

                  {/* Location */}
                  <motion.div className="contact-detail-stark" variants={fadeUp}>
                    <div className="contact-detail-stark__icon"><MapPin size={18} strokeWidth={1} /></div>
                    <div className="contact-detail-stark__body">
                      <p className="uppercase-sm">LOCATION</p>
                      <span className="contact-detail-stark__value">Kasur / Lahore, Pakistan (PKT)</span>
                    </div>
                  </motion.div>

                  {/* Live local time */}
                  <motion.div className="contact-detail-stark" variants={fadeUp}>
                    <div className="contact-detail-stark__icon"><Clock size={18} strokeWidth={1} /></div>
                    <div className="contact-detail-stark__body">
                      <p className="uppercase-sm">LOCAL TIME</p>
                      <span className="contact-detail-stark__value font-mono">{pkTime}</span>
                    </div>
                  </motion.div>
                </div>

                <motion.div className="contact-availability-stark" variants={fadeUp}>
                  <div className="contact-availability-stark__dot" />
                  <p className="uppercase-sm">Open to AI Engineer, ML Engineer &amp; Full-Stack Roles</p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </motion.main>
  )
}

// Small inline component to avoid the <>Sending</> text issue
function Sending() {
  return <span>Sending…</span>
}
