import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-teal-950 text-white/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <img src="/logo-gold.svg" alt="Kaleidoscope Dental Specialists" className="h-8 w-auto" />
            </div>
            <p className="font-sans text-sm text-white/60 leading-relaxed max-w-xs">
              Specialist implant and restorative dentistry in Marylebone. Consultant-led. Precision-driven. Built around you.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-gold-500 mb-5">Navigation</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Home',        to: '/' },
                { label: 'Treatments',  to: '/treatments' },
                { label: 'About Us',    to: '/about' },
                { label: 'Pricing',     to: '/pricing' },
                { label: 'Contact',     to: '/contact' },
              ].map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="font-sans text-sm text-white/60 hover:text-white cursor-pointer transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-gold-500 mb-5">Treatments</h3>
            <ul className="space-y-2.5">
              {[
                'Dental Implants',
                'Full Arch Implants',
                'Smile Makeovers',
                'Full Mouth Rehabilitation',
                'Facial Aesthetics',
                'Hygiene & Preventive',
              ].map(t => (
                <li key={t}>
                  <Link
                    to="/treatments"
                    className="font-sans text-sm text-white/60 hover:text-white cursor-pointer transition-colors duration-200"
                  >
                    {t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-gold-500 mb-5">Contact</h3>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-gold-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span className="font-sans text-sm text-white/60 leading-snug">
                  1 Orchard St<br />London W1H 6HJ
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-gold-500 shrink-0" aria-hidden="true" />
                <a href="tel:07745325295" className="font-sans text-sm text-white/60 hover:text-white cursor-pointer transition-colors">
                  07745 325295
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-gold-500 shrink-0" aria-hidden="true" />
                <a href="mailto:Hello@kaleidoscopedentalspecialists.com" className="font-sans text-sm text-white/60 hover:text-white cursor-pointer transition-colors break-all">
                  Hello@kaleidoscope<wbr />dentalspecialists.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={14} className="text-gold-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span className="font-sans text-sm text-white/60 leading-snug">
                  By appointment<br />
                  <span className="text-gold-400">Evening availability</span>
                </span>
              </li>
            </ul>
            <a
              href="https://wa.me/447745325295"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 bg-green-700/30 border border-green-600/40 text-green-400
                         font-sans text-xs font-semibold tracking-wide rounded-sm hover:bg-green-700/50 cursor-pointer transition-all duration-200"
            >
              <WhatsAppIcon />
              Message us on WhatsApp
            </a>
          </div>

        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs text-white/40">
            © {new Date().getFullYear()} Kaleidoscope Dental Specialists Ltd. All rights reserved.
          </p>
          <p className="font-sans text-xs text-white/40">
            GDC-registered Specialists in Prosthodontics. Regulated by the General Dental Council.
          </p>
        </div>
      </div>
    </footer>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}
