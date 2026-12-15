'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HeartPulse, Menu, Phone, X } from 'lucide-react';
import { navLinks, site } from '@/app/data/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream-50/85 shadow-soft backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="section-shell flex h-18 items-center justify-between gap-4 py-3">
        <a href="#home" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-sage-600 text-white shadow-soft">
            <HeartPulse className="h-6 w-6" strokeWidth={1.8} />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold text-teal-950">
              {site.name}
            </span>
            <span className="block text-[11px] font-medium text-teal-700">
              {site.tagline}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-[15px] font-medium text-teal-900/80 transition-colors hover:text-teal-700 after:absolute after:-bottom-1.5 after:right-0 after:h-0.5 after:w-0 after:rounded-full after:bg-teal-500 after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${site.phoneDial}`}
            className="flex items-center gap-2 rounded-full border border-teal-200 bg-white/70 px-4 py-2.5 text-sm font-semibold text-teal-800 transition hover:border-teal-400 hover:bg-white"
          >
            <Phone className="h-4 w-4" />
            {site.phone}
          </a>
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-l from-teal-600 to-teal-500 px-5 py-2.5 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lifted"
          >
            مشاوره محرمانه رایگان
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="باز و بسته کردن منو"
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-teal-200 bg-white/70 text-teal-900 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-teal-100/70 bg-cream-50/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="section-shell flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-[15px] font-medium text-teal-900 transition hover:bg-teal-100/60"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-2xl bg-teal-600 px-4 py-3.5 text-center text-[15px] font-bold text-white"
              >
                مشاوره محرمانه رایگان
              </a>
              <a
                href={`tel:${site.phoneDial}`}
                className="flex items-center justify-center gap-2 rounded-2xl border border-teal-200 px-4 py-3 text-sm font-semibold text-teal-800"
              >
                <Phone className="h-4 w-4" />
                {site.phone}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
