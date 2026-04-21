import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { MapPin, Phone, Mail, Clock, ArrowRight, Send, CheckCircle } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import AnimateIn from '../components/AnimateIn'
import { motion } from 'framer-motion'

const treatmentOptions = [
  'Dental Implants',
  'Full Arch Implants',
  'Smile Makeover / Veneers',
  'Full Mouth Rehabilitation',
  'Facial Aesthetics',
  'Hygiene / Preventive',
  'Finance enquiry',
  'Not sure yet — need advice',
]

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '', email: '', phone: '', treatment: '', message: '', consent: false,
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setFormState(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  function validate() {
    const errs = {}
    if (!formState.name.trim())    errs.name    = 'Please enter your name'
    if (!formState.email.trim())   errs.email   = 'Please enter your email address'
    if (!/\S+@\S+\.\S+/.test(formState.email)) errs.email = 'Please enter a valid email address'
    if (!formState.consent)        errs.consent = 'Please confirm your consent to be contacted'
    return errs
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setSubmitted(true)
  }

  return (
    <PageTransition>
      <Helmet>
        <title>Contact | Kaleidoscope Dental Specialists Marylebone London</title>
        <meta name="description" content="Contact Kaleidoscope Dental Specialists in Marylebone, London. Book a specialist dental consultation. Call, WhatsApp, or use our contact form." />
        <link rel="canonical" href="https://kaleidoscopedentalspecialists.com/contact" />
      </Helmet>

      <main>

        {/* Page hero */}
        <section className="bg-teal-900 pt-32 pb-14 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute bottom-0 right-0 w-80 h-80 translate-x-1/3 translate-y-1/3 rounded-full bg-teal-700/30 blur-3xl" />
          </div>
          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <AnimateIn>
              <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-gold-400 mb-4">Get in touch</p>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <h1 className="font-serif text-display-lg text-white mb-4 max-w-xl">
                Begin your journey
              </h1>
            </AnimateIn>
            <AnimateIn delay={0.2}>
              <p className="font-sans text-lg font-300 text-white/65 max-w-lg leading-relaxed">
                Reach out to book a specialist consultation, ask a question, or simply find out if we are the right practice for your needs.
              </p>
            </AnimateIn>
          </div>
        </section>

        {/* Main content */}
        <section className="bg-cream py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

              {/* Contact info — left */}
              <div className="lg:col-span-2">
                <AnimateIn direction="left">
                  <h2 className="font-serif text-2xl font-medium text-teal-900 mb-7">Find us</h2>

                  <div className="space-y-6 mb-8">
                    <ContactItem icon={MapPin}>
                      <p className="font-sans text-sm font-semibold text-teal-900">Kaleidoscope Dental Specialists</p>
                      <p className="font-sans text-sm text-teal-700/70">1 Orchard St, London W1H 6HJ</p>
                    </ContactItem>

                    <ContactItem icon={Phone}>
                      <a href="tel:07745325295" className="font-sans text-sm font-semibold text-teal-900 hover:text-teal-700 cursor-pointer transition-colors">
                        07745 325295
                      </a>
                    </ContactItem>

                    <ContactItem icon={Mail}>
                      <a
                        href="mailto:Hello@kaleidoscopedentalspecialists.com"
                        className="font-sans text-sm text-teal-700/80 hover:text-teal-900 cursor-pointer transition-colors break-all"
                      >
                        Hello@kaleidoscopedentalspecialists.com
                      </a>
                    </ContactItem>

                    <ContactItem icon={Clock}>
                      <p className="font-sans text-sm font-semibold text-teal-900 mb-0.5">By appointment</p>
                      <p className="font-sans text-sm text-teal-700/65">Monday – Friday, including <span className="text-gold-600 font-medium">evening appointments</span></p>
                      <p className="font-sans text-sm text-teal-700/65">Saturday mornings available</p>
                    </ContactItem>
                  </div>

                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/447745325295"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-5 py-4 bg-green-700/10 border border-green-600/30 text-green-800 rounded-sm hover:bg-green-700/20 cursor-pointer transition-all duration-200 mb-8"
                  >
                    <WhatsAppIcon />
                    <div>
                      <p className="font-sans text-sm font-semibold">Message us on WhatsApp</p>
                      <p className="font-sans text-xs text-green-700/70">Quickest way to get a response</p>
                    </div>
                  </a>

                  {/* Map */}
                  <div className="rounded-sm overflow-hidden border border-cream-subtle shadow-card">
                    <iframe
                      title="Kaleidoscope Dental Specialists location map"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.8!2d-0.1617!3d51.5153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s1+Orchard+St%2C+London+W1H+6HJ!5e0!3m2!1sen!2suk!4v1"
                      width="100%"
                      height="220"
                      style={{ border: 0, display: 'block' }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </AnimateIn>
              </div>

              {/* Form — right */}
              <div className="lg:col-span-3">
                <AnimateIn delay={0.15} direction="right">
                  {submitted ? (
                    <SuccessMessage />
                  ) : (
                    <div className="bg-white rounded-sm shadow-card-lg p-8 lg:p-10">
                      <h2 className="font-serif text-2xl font-medium text-teal-900 mb-2">Book a consultation</h2>
                      <p className="font-sans text-sm text-teal-700/60 mb-8">
                        Complete the form below and we will be in touch within one working day to confirm your appointment.
                      </p>

                      <form onSubmit={handleSubmit} noValidate className="space-y-5">
                        {/* Name */}
                        <FormField label="Full name" required error={errors.name}>
                          <input
                            type="text"
                            name="name"
                            id="name"
                            value={formState.name}
                            onChange={handleChange}
                            placeholder="Your full name"
                            autoComplete="name"
                            aria-describedby={errors.name ? 'name-error' : undefined}
                            className={inputClass(errors.name)}
                          />
                        </FormField>

                        {/* Email */}
                        <FormField label="Email address" required error={errors.email}>
                          <input
                            type="email"
                            name="email"
                            id="email"
                            value={formState.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            autoComplete="email"
                            aria-describedby={errors.email ? 'email-error' : undefined}
                            className={inputClass(errors.email)}
                          />
                        </FormField>

                        {/* Phone */}
                        <FormField label="Phone number" error={errors.phone}>
                          <input
                            type="tel"
                            name="phone"
                            id="phone"
                            value={formState.phone}
                            onChange={handleChange}
                            placeholder="07700 000000"
                            autoComplete="tel"
                            className={inputClass(errors.phone)}
                          />
                        </FormField>

                        {/* Treatment */}
                        <FormField label="I am interested in" error={errors.treatment}>
                          <select
                            name="treatment"
                            id="treatment"
                            value={formState.treatment}
                            onChange={handleChange}
                            className={`${inputClass(errors.treatment)} cursor-pointer`}
                          >
                            <option value="">Select a treatment or enquiry type</option>
                            {treatmentOptions.map(opt => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                        </FormField>

                        {/* Message */}
                        <FormField label="Message (optional)" error={errors.message}>
                          <textarea
                            name="message"
                            id="message"
                            rows={4}
                            value={formState.message}
                            onChange={handleChange}
                            placeholder="Tell us a bit about your situation, or ask any questions you have..."
                            className={`${inputClass(errors.message)} resize-none`}
                          />
                        </FormField>

                        {/* Consent */}
                        <div>
                          <label className="flex items-start gap-3 cursor-pointer group">
                            <input
                              type="checkbox"
                              name="consent"
                              checked={formState.consent}
                              onChange={handleChange}
                              aria-describedby={errors.consent ? 'consent-error' : undefined}
                              className="mt-0.5 w-4 h-4 rounded-sm border-cream-subtle text-teal-800 cursor-pointer accent-teal-800 shrink-0"
                            />
                            <span className="font-sans text-xs text-teal-700/65 leading-relaxed">
                              I consent to Kaleidoscope Dental Specialists contacting me regarding this enquiry. Your details will not be shared with third parties. View our privacy policy.
                            </span>
                          </label>
                          {errors.consent && (
                            <p id="consent-error" className="mt-1.5 font-sans text-xs text-red-600" role="alert">
                              {errors.consent}
                            </p>
                          )}
                        </div>

                        <motion.button
                          type="submit"
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          className="btn-primary w-full justify-center text-sm shadow-gold mt-2"
                        >
                          Send enquiry
                          <Send size={15} aria-hidden="true" />
                        </motion.button>

                        <p className="font-sans text-xs text-teal-600/50 text-center">
                          We aim to respond within one working day.
                        </p>
                      </form>
                    </div>
                  )}
                </AnimateIn>
              </div>

            </div>
          </div>
        </section>

      </main>
    </PageTransition>
  )
}

function ContactItem({ icon: Icon, children }) {
  return (
    <div className="flex items-start gap-3.5">
      <div className="w-8 h-8 rounded-sm bg-teal-50 flex items-center justify-center shrink-0 mt-0.5">
        <Icon size={15} className="text-teal-700" aria-hidden="true" />
      </div>
      <div>{children}</div>
    </div>
  )
}

function FormField({ label, required, error, children }) {
  return (
    <div>
      <label className="block font-sans text-xs font-semibold text-teal-800 mb-1.5 tracking-wide">
        {label}
        {required && <span className="text-gold-600 ml-0.5" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 font-sans text-xs text-red-600" role="alert">{error}</p>
      )}
    </div>
  )
}

function inputClass(hasError) {
  return `w-full px-4 py-3 font-sans text-sm text-teal-900 bg-cream border rounded-sm
    placeholder:text-teal-500/40 outline-none transition-all duration-200
    focus:border-teal-600 focus:ring-2 focus:ring-teal-100
    ${hasError ? 'border-red-400 focus:border-red-500 focus:ring-red-50' : 'border-cream-subtle hover:border-teal-300'}`
}

function SuccessMessage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="bg-white rounded-sm shadow-card-lg p-10 text-center"
    >
      <div className="w-14 h-14 rounded-full bg-teal-50 flex items-center justify-center mx-auto mb-5">
        <CheckCircle size={28} className="text-teal-700" aria-hidden="true" />
      </div>
      <h3 className="font-serif text-2xl font-medium text-teal-900 mb-3">Thank you for reaching out</h3>
      <p className="font-sans text-base text-teal-700/70 leading-relaxed max-w-sm mx-auto mb-6">
        We will review your enquiry and be in touch within one working day to confirm your consultation.
      </p>
      <p className="font-sans text-sm text-teal-600/60">
        If you need to speak with us sooner, please call or message us on WhatsApp.
      </p>
      <a
        href="https://wa.me/447745325295"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 px-5 py-3 bg-green-700/10 border border-green-600/30 text-green-800
                   font-sans text-sm font-semibold rounded-sm hover:bg-green-700/20 cursor-pointer transition-all duration-200"
      >
        <WhatsAppIcon />
        Message on WhatsApp
      </a>
    </motion.div>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-green-700 shrink-0" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}
